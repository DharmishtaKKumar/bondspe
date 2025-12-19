package com.indexfundssahihai

import expo.modules.ReactActivityDelegateWrapper
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import android.os.Bundle

import org.devio.rn.splashscreen.SplashScreen // here

import android.content.Intent
import android.content.res.Configuration

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

import com.onesignal.OneSignal
import com.onesignal.debug.LogLevel

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is
   * used to schedule
   * rendering of the component.
   */

  override fun onCreate(savedInstanceState: Bundle?) {
    SplashScreen.show(this,true) // here
    super.onCreate(null)
    
    // Verbose Logging set to help debug issues, remove before releasing your app.
    OneSignal.Debug.logLevel = LogLevel.VERBOSE

    // OneSignal Initialization
    OneSignal.initWithContext(this, "6f46a010-a7b8-48c6-ace4-a816c5db863a")

    // requestPermission will show the native Android notification permission prompt.
    // NOTE: It's recommended to use a OneSignal In-App Message to prompt instead.
    CoroutineScope(Dispatchers.IO).launch {
       OneSignal.Notifications.requestPermission(true)
    }
  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    val intent = Intent("onConfigurationChanged")
    intent.putExtra("newConfig", newConfig)
    sendBroadcast(intent)
  }

  override fun getMainComponentName(): String = "Index Funds Sahi Hai"

     override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent) 
    }

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      ReactActivityDelegateWrapper(this, BuildConfig.IS_NEW_ARCHITECTURE_ENABLED,
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled))
}
