package com.index_funds;

import expo.modules.ReactActivityDelegateWrapper;
import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;
import android.os.Bundle;

import org.devio.rn.splashscreen.SplashScreen; // here

import android.content.Intent;
import android.content.res.Configuration;

import com.onesignal.OneSignal;
import com.onesignal.debug.LogLevel;
import com.onesignal.Continue;

public class MainActivity extends ReactActivity {

  /**
   * Returns the name of the main component registered from JavaScript. This is
   * used to schedule
   * rendering of the component.
   */
  
  private static final String ONESIGNAL_APP_ID = "6f46a010-a7b8-48c6-ace4-a816c5db863a";

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    SplashScreen.show(this,R.style.SplashTheme,false); // here
    // if add true that splashscreen take full screen and if add false splashscreen show status bar
    super.onCreate(savedInstanceState);
    
    OneSignal.getDebug().setLogLevel(LogLevel.VERBOSE);
        
      // OneSignal Initialization
    OneSignal.initWithContext(this, ONESIGNAL_APP_ID);
		
		OneSignal.getNotifications().requestPermission(true, Continue.with(r -> {
      if (r.isSuccess()) {
        if (r.getData()) {
            // `requestPermission` completed successfully and the user has accepted permission
        } else {
          // `requestPermission` completed successfully but the user has rejected permission
        }
      } else {
          // `requestPermission` completed unsuccessfully, check `r.getThrowable()` for more info on the failure reason
      }
    }));
  }

  @Override
  public void onConfigurationChanged(Configuration newConfig) {
    super.onConfigurationChanged(newConfig);
    Intent intent = new Intent("onConfigurationChanged");
    intent.putExtra("newConfig", newConfig);
    this.sendBroadcast(intent);
  }

  @Override
  protected String getMainComponentName() {
    return "Index Fund Sahi Hai";
  }

  /**
   * Returns the instance of the {@link ReactActivityDelegate}. Here we use a util
   * class {@link
   * DefaultReactActivityDelegate} which allows you to easily enable Fabric and
   * Concurrent React
   * (aka React 18) with two boolean flags.
   */
  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new ReactActivityDelegateWrapper(this,
    BuildConfig.IS_NEW_ARCHITECTURE_ENABLED, new DefaultReactActivityDelegate(
        this,
        getMainComponentName(),
        // If you opted-in for the New Architecture, we enable the Fabric Renderer.
        DefaultNewArchitectureEntryPoint.getFabricEnabled()
      ));
  }
}
