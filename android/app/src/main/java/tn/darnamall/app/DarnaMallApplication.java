package tn.darnamall.app;

import android.app.Activity;
import android.app.Application;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;

import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.appopen.AppOpenAd;

import java.util.Date;

public class DarnaMallApplication extends Application implements Application.ActivityLifecycleCallbacks {
    private static final String TAG = "DarnaMallAds";
    // Google's official Android App Open test unit. Replace with the DARNA production unit after device testing.
    private static final String APP_OPEN_AD_UNIT = "ca-app-pub-3940256099942544/9257395921";
    private static final long FOUR_HOURS_MS = 4L * 60L * 60L * 1000L;

    private AppOpenAd appOpenAd;
    private boolean loadingAd;
    private boolean showingAd;
    private boolean hasBeenBackgrounded;
    private boolean pendingResumeAd;
    private int startedActivities;
    private Activity currentActivity;
    private long adLoadTime;
    private long lastShownTime;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @Override
    public void onCreate() {
        super.onCreate();
        registerActivityLifecycleCallbacks(this);
        SharedPreferences prefs = getSharedPreferences("darna_ads", MODE_PRIVATE);
        lastShownTime = prefs.getLong("last_app_open_shown", 0L);
        MobileAds.initialize(this, status -> mainHandler.post(this::loadAppOpenAd));
    }

    private final Runnable retryLoadAd = this::loadAppOpenAd;

    private void loadAppOpenAd() {
        if (loadingAd || appOpenAd != null) return;
        loadingAd = true;
        AdRequest request = new AdRequest.Builder().build();
        AppOpenAd.load(this, APP_OPEN_AD_UNIT, request, new AppOpenAd.AppOpenAdLoadCallback() {
            @Override
            public void onAdLoaded(AppOpenAd ad) {
                appOpenAd = ad;
                adLoadTime = new Date().getTime();
                loadingAd = false;
                Log.d(TAG, "App Open test ad loaded.");
                if (pendingResumeAd && startedActivities > 0 && System.currentTimeMillis() - lastShownTime >= FOUR_HOURS_MS) {
                    pendingResumeAd = false;
                    Activity activity = currentActivity;
                    mainHandler.postDelayed(() -> showAppOpenAdIfReady(activity), 700L);
                }
            }

            @Override
            public void onAdFailedToLoad(LoadAdError error) {
                loadingAd = false;
                appOpenAd = null;
                Log.w(TAG, "App Open ad failed to load (code=" + error.getCode() + "): " + error.getMessage());
                // Retry transient no-fill/network failures; do not leave ads permanently disabled.
                mainHandler.removeCallbacks(retryLoadAd);
                mainHandler.postDelayed(retryLoadAd, 30000L);
            }
        });
    }

    private void showAppOpenAdIfReady(Activity activity) {
        if (activity == null || activity.isFinishing() || activity.isDestroyed() || showingAd) return;
        if (appOpenAd == null || System.currentTimeMillis() - adLoadTime >= FOUR_HOURS_MS) {
            appOpenAd = null;
            loadAppOpenAd();
            return;
        }
        showingAd = true;
        pendingResumeAd = false;
        AppOpenAd ad = appOpenAd;
        appOpenAd = null;
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdShowedFullScreenContent() {
                Log.d(TAG, "App Open ad shown.");
            }

            @Override
            public void onAdDismissedFullScreenContent() {
                showingAd = false;
                lastShownTime = System.currentTimeMillis();
                getSharedPreferences("darna_ads", MODE_PRIVATE).edit()
                    .putLong("last_app_open_shown", lastShownTime).apply();
                loadAppOpenAd();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(com.google.android.gms.ads.AdError error) {
                showingAd = false;
                Log.w(TAG, "App Open ad failed to show: " + error.getMessage());
                loadAppOpenAd();
            }
        });
        ad.show(activity);
    }

    @Override public void onActivityCreated(Activity activity, Bundle state) {}
    @Override public void onActivityResumed(Activity activity) {
        if (!isAdActivity(activity) && currentActivity == null) currentActivity = activity;
    }
    @Override public void onActivityPaused(Activity activity) {}
    @Override public void onActivitySaveInstanceState(Activity activity, Bundle state) {}
    @Override public void onActivityDestroyed(Activity activity) {
        if (currentActivity == activity) currentActivity = null;
    }

    @Override
    public void onActivityStarted(Activity activity) {
        if (isAdActivity(activity)) return;
        boolean wasInBackground = startedActivities == 0 && hasBeenBackgrounded;
        startedActivities++;
        currentActivity = activity;
        if (wasInBackground) {
            long now = System.currentTimeMillis();
            // Never interrupt the first launch. If loading is still in progress, show after it completes.
            if (now - lastShownTime >= FOUR_HOURS_MS) {
                pendingResumeAd = true;
                if (appOpenAd != null) {
                    pendingResumeAd = false;
                    mainHandler.postDelayed(() -> showAppOpenAdIfReady(activity), 700L);
                } else {
                    loadAppOpenAd();
                }
            }
            hasBeenBackgrounded = false;
        }
    }

    @Override
    public void onActivityStopped(Activity activity) {
        if (isAdActivity(activity)) return;
        startedActivities = Math.max(0, startedActivities - 1);
        if (startedActivities == 0) hasBeenBackgrounded = true;
        if (currentActivity == activity) currentActivity = null;
    }

    private boolean isAdActivity(Activity activity) {
        return activity.getClass().getName().contains("ads.AdActivity");
    }
}
