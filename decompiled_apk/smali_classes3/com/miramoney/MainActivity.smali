.class public Lcom/miramoney/MainActivity;
.super Lcom/facebook/react/ReactActivity;
.source "MainActivity.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/miramoney/MainActivity$MainActivityDelegate;
    }
.end annotation


# instance fields
.field private logger:Lcom/facebook/appevents/AppEventsLogger;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 17
    invoke-direct {p0}, Lcom/facebook/react/ReactActivity;-><init>()V

    return-void
.end method


# virtual methods
.method protected createReactActivityDelegate()Lcom/facebook/react/ReactActivityDelegate;
    .locals 3

    .line 56
    new-instance v0, Lexpo/modules/ReactActivityDelegateWrapper;

    new-instance v1, Lcom/miramoney/MainActivity$MainActivityDelegate;

    invoke-virtual {p0}, Lcom/miramoney/MainActivity;->getMainComponentName()Ljava/lang/String;

    move-result-object v2

    invoke-direct {v1, p0, v2}, Lcom/miramoney/MainActivity$MainActivityDelegate;-><init>(Lcom/facebook/react/ReactActivity;Ljava/lang/String;)V

    const/4 v2, 0x0

    invoke-direct {v0, p0, v2, v1}, Lexpo/modules/ReactActivityDelegateWrapper;-><init>(Lcom/facebook/react/ReactActivity;ZLcom/facebook/react/ReactActivityDelegate;)V

    return-object v0
.end method

.method protected getMainComponentName()Ljava/lang/String;
    .locals 1

    const-string v0, "MIRAMoney"

    return-object v0
.end method

.method public logSentFriendRequestEvent()V
    .locals 2

    .line 64
    iget-object v0, p0, Lcom/miramoney/MainActivity;->logger:Lcom/facebook/appevents/AppEventsLogger;

    if-eqz v0, :cond_0

    const-string v1, "sentFriendRequest"

    .line 65
    invoke-virtual {v0, v1}, Lcom/facebook/appevents/AppEventsLogger;->logEvent(Ljava/lang/String;)V

    :cond_0
    return-void
.end method

.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 2

    .line 39
    invoke-super {p0, p1}, Lcom/facebook/react/ReactActivity;->onConfigurationChanged(Landroid/content/res/Configuration;)V

    .line 40
    new-instance v0, Landroid/content/Intent;

    const-string v1, "onConfigurationChanged"

    invoke-direct {v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    const-string v1, "newConfig"

    .line 41
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Landroid/os/Parcelable;)Landroid/content/Intent;

    .line 42
    invoke-virtual {p0, v0}, Lcom/miramoney/MainActivity;->sendBroadcast(Landroid/content/Intent;)V

    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .locals 1

    .line 27
    invoke-static {p0}, Lorg/devio/rn/splashscreen/SplashScreen;->show(Landroid/app/Activity;)V

    if-eqz p1, :cond_0

    const-string v0, "android:support:fragments"

    .line 29
    invoke-virtual {p1, v0}, Landroid/os/Bundle;->remove(Ljava/lang/String;)V

    const-string v0, "android:fragments"

    .line 30
    invoke-virtual {p1, v0}, Landroid/os/Bundle;->remove(Ljava/lang/String;)V

    .line 32
    :cond_0
    invoke-super {p0, p1}, Lcom/facebook/react/ReactActivity;->onCreate(Landroid/os/Bundle;)V

    .line 33
    invoke-static {p0}, Lcom/facebook/appevents/AppEventsLogger;->newLogger(Landroid/content/Context;)Lcom/facebook/appevents/AppEventsLogger;

    move-result-object p1

    iput-object p1, p0, Lcom/miramoney/MainActivity;->logger:Lcom/facebook/appevents/AppEventsLogger;

    return-void
.end method
