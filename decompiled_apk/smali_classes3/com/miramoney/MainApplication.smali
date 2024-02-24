.class public Lcom/miramoney/MainApplication;
.super Landroid/app/Application;
.source "MainApplication.java"

# interfaces
.implements Lcom/facebook/react/ReactApplication;


# instance fields
.field private final mNewArchitectureNativeHost:Lcom/facebook/react/ReactNativeHost;

.field private final mReactNativeHost:Lcom/facebook/react/ReactNativeHost;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 26
    invoke-direct {p0}, Landroid/app/Application;-><init>()V

    .line 28
    new-instance v0, Lexpo/modules/ReactNativeHostWrapper;

    new-instance v1, Lcom/miramoney/MainApplication$1;

    invoke-direct {v1, p0, p0}, Lcom/miramoney/MainApplication$1;-><init>(Lcom/miramoney/MainApplication;Landroid/app/Application;)V

    invoke-direct {v0, p0, v1}, Lexpo/modules/ReactNativeHostWrapper;-><init>(Landroid/app/Application;Lcom/facebook/react/ReactNativeHost;)V

    iput-object v0, p0, Lcom/miramoney/MainApplication;->mReactNativeHost:Lcom/facebook/react/ReactNativeHost;

    .line 57
    new-instance v0, Lexpo/modules/ReactNativeHostWrapper;

    new-instance v1, Lcom/miramoney/newarchitecture/MainApplicationReactNativeHost;

    invoke-direct {v1, p0}, Lcom/miramoney/newarchitecture/MainApplicationReactNativeHost;-><init>(Landroid/app/Application;)V

    invoke-direct {v0, p0, v1}, Lexpo/modules/ReactNativeHostWrapper;-><init>(Landroid/app/Application;Lcom/facebook/react/ReactNativeHost;)V

    iput-object v0, p0, Lcom/miramoney/MainApplication;->mNewArchitectureNativeHost:Lcom/facebook/react/ReactNativeHost;

    return-void
.end method

.method private static initializeFlipper(Landroid/content/Context;Lcom/facebook/react/ReactInstanceManager;)V
    .locals 0

    return-void
.end method


# virtual methods
.method public getReactNativeHost()Lcom/facebook/react/ReactNativeHost;
    .locals 1

    .line 65
    iget-object v0, p0, Lcom/miramoney/MainApplication;->mReactNativeHost:Lcom/facebook/react/ReactNativeHost;

    return-object v0
.end method

.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 0

    .line 113
    invoke-super {p0, p1}, Landroid/app/Application;->onConfigurationChanged(Landroid/content/res/Configuration;)V

    .line 114
    invoke-static {p0, p1}, Lexpo/modules/ApplicationLifecycleDispatcher;->onConfigurationChanged(Landroid/app/Application;Landroid/content/res/Configuration;)V

    return-void
.end method

.method public onCreate()V
    .locals 1

    .line 71
    invoke-super {p0}, Landroid/app/Application;->onCreate()V

    const/4 v0, 0x0

    .line 73
    sput-boolean v0, Lcom/facebook/react/config/ReactFeatureFlags;->useTurboModules:Z

    .line 74
    invoke-static {p0, v0}, Lcom/facebook/soloader/SoLoader;->init(Landroid/content/Context;Z)V

    .line 75
    invoke-virtual {p0}, Lcom/miramoney/MainApplication;->getReactNativeHost()Lcom/facebook/react/ReactNativeHost;

    move-result-object v0

    invoke-virtual {v0}, Lcom/facebook/react/ReactNativeHost;->getReactInstanceManager()Lcom/facebook/react/ReactInstanceManager;

    move-result-object v0

    invoke-static {p0, v0}, Lcom/miramoney/MainApplication;->initializeFlipper(Landroid/content/Context;Lcom/facebook/react/ReactInstanceManager;)V

    .line 76
    invoke-static {}, Lorg/wonday/orientation/OrientationActivityLifecycle;->getInstance()Lorg/wonday/orientation/OrientationActivityLifecycle;

    move-result-object v0

    invoke-virtual {p0, v0}, Lcom/miramoney/MainApplication;->registerActivityLifecycleCallbacks(Landroid/app/Application$ActivityLifecycleCallbacks;)V

    .line 77
    invoke-static {p0}, Lexpo/modules/ApplicationLifecycleDispatcher;->onApplicationCreate(Landroid/app/Application;)V

    return-void
.end method
