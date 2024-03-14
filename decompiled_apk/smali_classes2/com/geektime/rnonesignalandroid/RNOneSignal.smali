.class public Lcom/geektime/rnonesignalandroid/RNOneSignal;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OSPermissionObserver;
.implements Lcom/onesignal/OSSubscriptionObserver;
.implements Lcom/onesignal/OneSignal$OSNotificationOpenedHandler;
.implements Lcom/onesignal/OSEmailSubscriptionObserver;
.implements Lcom/facebook/react/bridge/LifecycleEventListener;
.implements Lcom/onesignal/OneSignal$OSInAppMessageClickHandler;
.implements Lcom/onesignal/OSSMSSubscriptionObserver;


# static fields
.field public static final HIDDEN_MESSAGE_KEY:Ljava/lang/String; = "hidden"


# instance fields
.field private hasSetEmailSubscriptionObserver:Z

.field private hasSetInAppClickedHandler:Z

.field private hasSetPermissionObserver:Z

.field private hasSetSMSSubscriptionObserver:Z

.field private hasSetSubscriptionObserver:Z

.field private inAppMessageActionResult:Lcom/onesignal/OSInAppMessageAction;

.field private mReactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private mReactContext:Lcom/facebook/react/bridge/ReactContext;

.field private notificationReceivedEventCache:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/onesignal/OSNotificationReceivedEvent;",
            ">;"
        }
    .end annotation
.end field

.field private oneSignalInitDone:Z

.field private pendingGetTagsCallback:Lcom/facebook/react/bridge/Callback;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 149
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    const/4 v0, 0x0

    .line 101
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetInAppClickedHandler:Z

    .line 102
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSubscriptionObserver:Z

    .line 103
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetEmailSubscriptionObserver:Z

    .line 104
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSMSSubscriptionObserver:Z

    .line 105
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetPermissionObserver:Z

    .line 150
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->mReactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 151
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->mReactContext:Lcom/facebook/react/bridge/ReactContext;

    .line 152
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 153
    new-instance p1, Ljava/util/HashMap;

    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->notificationReceivedEventCache:Ljava/util/HashMap;

    return-void
.end method

.method static synthetic access$000(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;)Lorg/json/JSONObject;
    .locals 0
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Lorg/json/JSONException;
        }
    .end annotation

    .line 80
    invoke-direct {p0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->jsonFromErrorMessageString(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object p0

    return-object p0
.end method

.method static synthetic access$100(Lcom/geektime/rnonesignalandroid/RNOneSignal;)Lcom/facebook/react/bridge/Callback;
    .locals 0

    .line 80
    iget-object p0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->pendingGetTagsCallback:Lcom/facebook/react/bridge/Callback;

    return-object p0
.end method

.method static synthetic access$102(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/facebook/react/bridge/Callback;)Lcom/facebook/react/bridge/Callback;
    .locals 0

    .line 80
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->pendingGetTagsCallback:Lcom/facebook/react/bridge/Callback;

    return-object p1
.end method

.method static synthetic access$200(Lcom/geektime/rnonesignalandroid/RNOneSignal;)Ljava/util/HashMap;
    .locals 0

    .line 80
    iget-object p0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->notificationReceivedEventCache:Ljava/util/HashMap;

    return-object p0
.end method

.method static synthetic access$300(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 0

    .line 80
    invoke-direct {p0, p1, p2}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method static synthetic access$400(Lcom/geektime/rnonesignalandroid/RNOneSignal;)Z
    .locals 0

    .line 80
    iget-boolean p0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetInAppClickedHandler:Z

    return p0
.end method

.method static synthetic access$502(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/onesignal/OSInAppMessageAction;)Lcom/onesignal/OSInAppMessageAction;
    .locals 0

    .line 80
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->inAppMessageActionResult:Lcom/onesignal/OSInAppMessageAction;

    return-object p1
.end method

.method private appIdFromManifest(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/lang/String;
    .locals 2

    .line 115
    :try_start_0
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactApplicationContext;->getPackageManager()Landroid/content/pm/PackageManager;

    move-result-object v0

    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactApplicationContext;->getPackageName()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {p1}, Lcom/facebook/react/bridge/ReactApplicationContext;->getPackageManager()Landroid/content/pm/PackageManager;

    const/16 p1, 0x80

    invoke-virtual {v0, v1, p1}, Landroid/content/pm/PackageManager;->getApplicationInfo(Ljava/lang/String;I)Landroid/content/pm/ApplicationInfo;

    move-result-object p1

    .line 116
    iget-object p1, p1, Landroid/content/pm/ApplicationInfo;->metaData:Landroid/os/Bundle;

    const-string v0, "onesignal_app_id"

    .line 117
    invoke-virtual {p1, v0}, Landroid/os/Bundle;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    return-object p1

    :catchall_0
    move-exception p1

    .line 119
    invoke-virtual {p1}, Ljava/lang/Throwable;->printStackTrace()V

    const/4 p1, 0x0

    return-object p1
.end method

.method private initOneSignal()V
    .locals 2

    const-string v0, "react"

    .line 162
    sput-object v0, Lcom/onesignal/OneSignal;->sdkType:Ljava/lang/String;

    .line 163
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->mReactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactApplicationContext;->getCurrentActivity()Landroid/app/Activity;

    move-result-object v0

    .line 165
    iget-boolean v1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->oneSignalInitDone:Z

    if-eqz v1, :cond_0

    const-string v0, "OneSignal"

    const-string v1, "Already initialized the OneSignal React-Native SDK"

    .line 166
    invoke-static {v0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    return-void

    :cond_0
    const/4 v1, 0x1

    .line 170
    iput-boolean v1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->oneSignalInitDone:Z

    if-nez v0, :cond_1

    .line 176
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->mReactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactApplicationContext;->getApplicationContext()Landroid/content/Context;

    move-result-object v0

    .line 179
    :cond_1
    invoke-static {p0}, Lcom/onesignal/OneSignal;->setInAppMessageClickHandler(Lcom/onesignal/OneSignal$OSInAppMessageClickHandler;)V

    .line 180
    invoke-static {v0}, Lcom/onesignal/OneSignal;->initWithContext(Landroid/content/Context;)V

    return-void
.end method

.method private jsonFromErrorMessageString(Ljava/lang/String;)Lorg/json/JSONObject;
    .locals 2
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Lorg/json/JSONException;
        }
    .end annotation

    .line 145
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    const-string v1, "error"

    invoke-virtual {v0, v1, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    move-result-object p1

    return-object p1
.end method

.method private removeHandlers()V
    .locals 1

    const/4 v0, 0x0

    .line 132
    invoke-static {v0}, Lcom/onesignal/OneSignal;->setInAppMessageClickHandler(Lcom/onesignal/OneSignal$OSInAppMessageClickHandler;)V

    .line 133
    invoke-static {v0}, Lcom/onesignal/OneSignal;->setNotificationOpenedHandler(Lcom/onesignal/OneSignal$OSNotificationOpenedHandler;)V

    .line 134
    invoke-static {v0}, Lcom/onesignal/OneSignal;->setNotificationWillShowInForegroundHandler(Lcom/onesignal/OneSignal$OSNotificationWillShowInForegroundHandler;)V

    .line 135
    invoke-static {v0}, Lcom/onesignal/OneSignal;->setInAppMessageLifecycleHandler(Lcom/onesignal/OSInAppMessageLifecycleHandler;)V

    return-void
.end method

.method private removeObservers()V
    .locals 0

    .line 125
    invoke-virtual {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeEmailSubscriptionObserver()V

    .line 126
    invoke-virtual {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removePermissionObserver()V

    .line 127
    invoke-virtual {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeSubscriptionObserver()V

    .line 128
    invoke-virtual {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeSMSSubscriptionObserver()V

    return-void
.end method

.method private sendEvent(Ljava/lang/String;Ljava/lang/Object;)V
    .locals 2

    .line 139
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->mReactContext:Lcom/facebook/react/bridge/ReactContext;

    const-class v1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 140
    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    move-result-object v0

    check-cast v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 141
    invoke-interface {v0, p1, p2}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method


# virtual methods
.method public addEmailSubscriptionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 247
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetEmailSubscriptionObserver:Z

    if-nez v0, :cond_0

    .line 248
    invoke-static {p0}, Lcom/onesignal/OneSignal;->addEmailSubscriptionObserver(Lcom/onesignal/OSEmailSubscriptionObserver;)V

    const/4 v0, 0x1

    .line 249
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetEmailSubscriptionObserver:Z

    :cond_0
    return-void
.end method

.method public addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    return-void
.end method

.method public addPermissionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 215
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetPermissionObserver:Z

    if-nez v0, :cond_0

    .line 216
    invoke-static {p0}, Lcom/onesignal/OneSignal;->addPermissionObserver(Lcom/onesignal/OSPermissionObserver;)V

    const/4 v0, 0x1

    .line 217
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetPermissionObserver:Z

    :cond_0
    return-void
.end method

.method public addSMSSubscriptionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 263
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSMSSubscriptionObserver:Z

    if-nez v0, :cond_0

    .line 264
    invoke-static {p0}, Lcom/onesignal/OneSignal;->addSMSSubscriptionObserver(Lcom/onesignal/OSSMSSubscriptionObserver;)V

    const/4 v0, 0x1

    .line 265
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSMSSubscriptionObserver:Z

    :cond_0
    return-void
.end method

.method public addSubscriptionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 231
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSubscriptionObserver:Z

    if-nez v0, :cond_0

    .line 232
    invoke-static {p0}, Lcom/onesignal/OneSignal;->addSubscriptionObserver(Lcom/onesignal/OSSubscriptionObserver;)V

    const/4 v0, 0x1

    .line 233
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSubscriptionObserver:Z

    :cond_0
    return-void
.end method

.method public addTrigger(Ljava/lang/String;Ljava/lang/Object;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 666
    invoke-static {p1, p2}, Lcom/onesignal/OneSignal;->addTrigger(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public addTriggers(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 671
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableMap;->toHashMap()Ljava/util/HashMap;

    move-result-object p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->addTriggers(Ljava/util/Map;)V

    return-void
.end method

.method public clearOneSignalNotifications()V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 533
    invoke-static {}, Lcom/onesignal/OneSignal;->clearOneSignalNotifications()V

    return-void
.end method

.method public completeNotificationEvent(Ljava/lang/String;Z)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 642
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->notificationReceivedEventCache:Ljava/util/HashMap;

    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lcom/onesignal/OSNotificationReceivedEvent;

    if-nez v0, :cond_0

    .line 645
    new-instance p2, Ljava/lang/StringBuilder;

    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v0, "(java): could not find cached notification received event with id "

    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    const-string p2, "OneSignal"

    invoke-static {p2, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    return-void

    :cond_0
    if-eqz p2, :cond_1

    .line 650
    invoke-virtual {v0}, Lcom/onesignal/OSNotificationReceivedEvent;->getNotification()Lcom/onesignal/OSNotification;

    move-result-object p2

    invoke-virtual {v0, p2}, Lcom/onesignal/OSNotificationReceivedEvent;->complete(Lcom/onesignal/OSNotification;)V

    goto :goto_0

    :cond_1
    const/4 p2, 0x0

    .line 652
    invoke-virtual {v0, p2}, Lcom/onesignal/OSNotificationReceivedEvent;->complete(Lcom/onesignal/OSNotification;)V

    .line 655
    :goto_0
    iget-object p2, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->notificationReceivedEventCache:Ljava/util/HashMap;

    invoke-virtual {p2, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    return-void
.end method

.method public deleteTags(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 347
    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->convertReableArrayIntoStringCollection(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Collection;

    move-result-object p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->deleteTags(Ljava/util/Collection;)V

    return-void
.end method

.method public disablePush(Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 327
    invoke-static {p1}, Lcom/onesignal/OneSignal;->disablePush(Z)V

    return-void
.end method

.method public getDeviceState(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 281
    invoke-static {}, Lcom/onesignal/OneSignal;->getDeviceState()Lcom/onesignal/OSDeviceState;

    move-result-object v0

    if-nez v0, :cond_0

    const-string v0, "OneSignal"

    const-string v1, "getDeviceState: OSDeviceState is null"

    .line 283
    invoke-static {v0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    const-string v0, "Null OSDeviceState"

    const-string v1, "OSDeviceState is null"

    .line 284
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    return-void

    .line 287
    :cond_0
    invoke-virtual {v0}, Lcom/onesignal/OSDeviceState;->toJSONObject()Lorg/json/JSONObject;

    move-result-object v0

    invoke-static {v0}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object v0

    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "OneSignal"

    return-object v0
.end method

.method public getTags(Lcom/facebook/react/bridge/Callback;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 352
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->pendingGetTagsCallback:Lcom/facebook/react/bridge/Callback;

    if-nez v0, :cond_0

    .line 353
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->pendingGetTagsCallback:Lcom/facebook/react/bridge/Callback;

    .line 355
    :cond_0
    new-instance p1, Lcom/geektime/rnonesignalandroid/RNOneSignal$2;

    invoke-direct {p1, p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$2;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;)V

    invoke-static {p1}, Lcom/onesignal/OneSignal;->getTags(Lcom/onesignal/OneSignal$OSGetTagsHandler;)V

    return-void
.end method

.method public getTriggerValueForKey(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 686
    invoke-static {p1}, Lcom/onesignal/OneSignal;->getTriggerValueForKey(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    if-nez v0, :cond_0

    .line 688
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "getTriggerValueForKey: There was no value for the key: "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    const-string v1, "OneSignal"

    invoke-static {v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 689
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "There was no value for the key: "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    const-string v0, "No Value"

    invoke-interface {p2, v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    return-void

    .line 692
    :cond_0
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public inAppMessageClicked(Lcom/onesignal/OSInAppMessageAction;)V
    .locals 1

    .line 722
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetInAppClickedHandler:Z

    if-nez v0, :cond_0

    .line 723
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->inAppMessageActionResult:Lcom/onesignal/OSInAppMessageAction;

    return-void

    .line 726
    :cond_0
    invoke-virtual {p1}, Lcom/onesignal/OSInAppMessageAction;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v0, "OneSignal-inAppMessageClicked"

    invoke-direct {p0, v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public initInAppMessageClickHandlerParams()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    .line 713
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetInAppClickedHandler:Z

    .line 714
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->inAppMessageActionResult:Lcom/onesignal/OSInAppMessageAction;

    if-eqz v0, :cond_0

    .line 715
    invoke-virtual {p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->inAppMessageClicked(Lcom/onesignal/OSInAppMessageAction;)V

    const/4 v0, 0x0

    .line 716
    iput-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->inAppMessageActionResult:Lcom/onesignal/OSInAppMessageAction;

    :cond_0
    return-void
.end method

.method public isLocationShared(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 496
    invoke-static {}, Lcom/onesignal/OneSignal;->isLocationShared()Z

    move-result v0

    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public logoutEmail(Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p1, v0, v1

    .line 395
    new-instance p1, Lcom/geektime/rnonesignalandroid/RNOneSignal$4;

    invoke-direct {p1, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$4;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1}, Lcom/onesignal/OneSignal;->logoutEmail(Lcom/onesignal/OneSignal$EmailUpdateHandler;)V

    return-void
.end method

.method public logoutSMSNumber(Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p1, v0, v1

    .line 447
    new-instance p1, Lcom/geektime/rnonesignalandroid/RNOneSignal$6;

    invoke-direct {p1, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$6;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1}, Lcom/onesignal/OneSignal;->logoutSMSNumber(Lcom/onesignal/OneSignal$OSSMSUpdateHandler;)V

    return-void
.end method

.method public notificationOpened(Lcom/onesignal/OSNotificationOpenedResult;)V
    .locals 1

    .line 623
    invoke-virtual {p1}, Lcom/onesignal/OSNotificationOpenedResult;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v0, "OneSignal-remoteNotificationOpened"

    invoke-direct {p0, v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onCatalystInstanceDestroy()V
    .locals 0

    .line 852
    invoke-direct {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeHandlers()V

    .line 853
    invoke-direct {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeObservers()V

    return-void
.end method

.method public onHostDestroy()V
    .locals 0

    .line 836
    invoke-direct {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeHandlers()V

    .line 837
    invoke-direct {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->removeObservers()V

    return-void
.end method

.method public onHostPause()V
    .locals 0

    return-void
.end method

.method public onHostResume()V
    .locals 0

    .line 847
    invoke-direct {p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->initOneSignal()V

    return-void
.end method

.method public onOSEmailSubscriptionChanged(Lcom/onesignal/OSEmailSubscriptionStateChanges;)V
    .locals 2

    const-string v0, "OneSignal"

    const-string v1, "sending email subscription change event"

    .line 203
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 204
    invoke-virtual {p1}, Lcom/onesignal/OSEmailSubscriptionStateChanges;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v0, "OneSignal-emailSubscriptionChanged"

    invoke-direct {p0, v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onOSPermissionChanged(Lcom/onesignal/OSPermissionStateChanges;)V
    .locals 2

    const-string v0, "OneSignal"

    const-string v1, "sending permission change event"

    .line 191
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 192
    invoke-virtual {p1}, Lcom/onesignal/OSPermissionStateChanges;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v0, "OneSignal-permissionChanged"

    invoke-direct {p0, v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onOSSubscriptionChanged(Lcom/onesignal/OSSubscriptionStateChanges;)V
    .locals 2

    const-string v0, "OneSignal"

    const-string v1, "sending subscription change event"

    .line 197
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 198
    invoke-virtual {p1}, Lcom/onesignal/OSSubscriptionStateChanges;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v0, "OneSignal-subscriptionChanged"

    invoke-direct {p0, v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public onSMSSubscriptionChanged(Lcom/onesignal/OSSMSSubscriptionStateChanges;)V
    .locals 2

    const-string v0, "OneSignal"

    const-string v1, "sending SMS subscription change event"

    .line 209
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 210
    invoke-virtual {p1}, Lcom/onesignal/OSSMSSubscriptionStateChanges;->toJSONObject()Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v0, "OneSignal-smsSubscriptionChanged"

    invoke-direct {p0, v0, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->sendEvent(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method public pauseInAppMessages(Ljava/lang/Boolean;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 761
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    move-result p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->pauseInAppMessages(Z)V

    return-void
.end method

.method public postNotification(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x2

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p2, v0, v1

    const/4 p2, 0x1

    aput-object p3, v0, p2

    .line 507
    new-instance p2, Lcom/geektime/rnonesignalandroid/RNOneSignal$8;

    invoke-direct {p2, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$8;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1, p2}, Lcom/onesignal/OneSignal;->postNotification(Ljava/lang/String;Lcom/onesignal/OneSignal$PostNotificationResponseHandler;)V

    return-void
.end method

.method public promptForPushNotificationsWithUserResponse(ZLcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p2, v0, v1

    .line 473
    new-instance p2, Lcom/geektime/rnonesignalandroid/RNOneSignal$7;

    invoke-direct {p2, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$7;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1, p2}, Lcom/onesignal/OneSignal;->promptForPushNotifications(ZLcom/onesignal/OneSignal$PromptForPushNotificationPermissionResponseHandler;)V

    return-void
.end method

.method public promptLocation()V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 486
    invoke-static {}, Lcom/onesignal/OneSignal;->promptLocation()V

    return-void
.end method

.method public provideUserConsent(Ljava/lang/Boolean;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 558
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    move-result p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->provideUserConsent(Z)V

    return-void
.end method

.method public removeEmailSubscriptionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 255
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetEmailSubscriptionObserver:Z

    if-eqz v0, :cond_0

    .line 256
    invoke-static {p0}, Lcom/onesignal/OneSignal;->removeEmailSubscriptionObserver(Lcom/onesignal/OSEmailSubscriptionObserver;)V

    const/4 v0, 0x0

    .line 257
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetEmailSubscriptionObserver:Z

    :cond_0
    return-void
.end method

.method public removeExternalUserId(Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p1, v0, v1

    .line 593
    new-instance p1, Lcom/geektime/rnonesignalandroid/RNOneSignal$10;

    invoke-direct {p1, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$10;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1}, Lcom/onesignal/OneSignal;->removeExternalUserId(Lcom/onesignal/OneSignal$OSExternalUserIdUpdateCompletionHandler;)V

    return-void
.end method

.method public removeGroupedNotifications(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 543
    invoke-static {p1}, Lcom/onesignal/OneSignal;->removeGroupedNotifications(Ljava/lang/String;)V

    return-void
.end method

.method public removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    return-void
.end method

.method public removeNotification(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 538
    invoke-static {p1}, Lcom/onesignal/OneSignal;->removeNotification(I)V

    return-void
.end method

.method public removePermissionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 223
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetPermissionObserver:Z

    if-eqz v0, :cond_0

    .line 224
    invoke-static {p0}, Lcom/onesignal/OneSignal;->removePermissionObserver(Lcom/onesignal/OSPermissionObserver;)V

    const/4 v0, 0x0

    .line 225
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetPermissionObserver:Z

    :cond_0
    return-void
.end method

.method public removeSMSSubscriptionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 271
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSMSSubscriptionObserver:Z

    if-eqz v0, :cond_0

    .line 272
    invoke-static {p0}, Lcom/onesignal/OneSignal;->removeSMSSubscriptionObserver(Lcom/onesignal/OSSMSSubscriptionObserver;)V

    const/4 v0, 0x0

    .line 273
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSMSSubscriptionObserver:Z

    :cond_0
    return-void
.end method

.method public removeSubscriptionObserver()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 239
    iget-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSubscriptionObserver:Z

    if-eqz v0, :cond_0

    .line 240
    invoke-static {p0}, Lcom/onesignal/OneSignal;->removeSubscriptionObserver(Lcom/onesignal/OSSubscriptionObserver;)V

    const/4 v0, 0x0

    .line 241
    iput-boolean v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal;->hasSetSubscriptionObserver:Z

    :cond_0
    return-void
.end method

.method public removeTriggerForKey(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 676
    invoke-static {p1}, Lcom/onesignal/OneSignal;->removeTriggerForKey(Ljava/lang/String;)V

    return-void
.end method

.method public removeTriggersForKeys(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 681
    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->convertReableArrayIntoStringCollection(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Collection;

    move-result-object p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->removeTriggersForKeys(Ljava/util/Collection;)V

    return-void
.end method

.method public requiresUserPrivacyConsent(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 548
    invoke-static {}, Lcom/onesignal/OneSignal;->requiresUserPrivacyConsent()Z

    move-result v0

    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public sendOutcome(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 770
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$14;

    invoke-direct {v0, p0, p2, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal$14;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/facebook/react/bridge/Callback;Ljava/lang/String;)V

    invoke-static {p1, v0}, Lcom/onesignal/OneSignal;->sendOutcome(Ljava/lang/String;Lcom/onesignal/OneSignal$OutcomeCallback;)V

    return-void
.end method

.method public sendOutcomeWithValue(Ljava/lang/String;FLcom/facebook/react/bridge/Callback;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 808
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$16;

    invoke-direct {v0, p0, p3, p1, p2}, Lcom/geektime/rnonesignalandroid/RNOneSignal$16;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/facebook/react/bridge/Callback;Ljava/lang/String;F)V

    invoke-static {p1, p2, v0}, Lcom/onesignal/OneSignal;->sendOutcomeWithValue(Ljava/lang/String;FLcom/onesignal/OneSignal$OutcomeCallback;)V

    return-void
.end method

.method public sendTag(Ljava/lang/String;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 337
    invoke-static {p1, p2}, Lcom/onesignal/OneSignal;->sendTag(Ljava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method public sendTags(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 342
    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->readableMapToJson(Lcom/facebook/react/bridge/ReadableMap;)Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->sendTags(Lorg/json/JSONObject;)V

    return-void
.end method

.method public sendUniqueOutcome(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 789
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$15;

    invoke-direct {v0, p0, p2, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal$15;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/facebook/react/bridge/Callback;Ljava/lang/String;)V

    invoke-static {p1, v0}, Lcom/onesignal/OneSignal;->sendUniqueOutcome(Ljava/lang/String;Lcom/onesignal/OneSignal$OutcomeCallback;)V

    return-void
.end method

.method public setAppId(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 185
    invoke-static {p1}, Lcom/onesignal/OneSignal;->setAppId(Ljava/lang/String;)V

    return-void
.end method

.method public setEmail(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p3, v0, v1

    .line 369
    new-instance p3, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;

    invoke-direct {p3, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1, p2, p3}, Lcom/onesignal/OneSignal;->setEmail(Ljava/lang/String;Ljava/lang/String;Lcom/onesignal/OneSignal$EmailUpdateHandler;)V

    return-void
.end method

.method public setExternalUserId(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p3, v0, v1

    .line 569
    new-instance p3, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;

    invoke-direct {p3, p0, p1, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1, p2, p3}, Lcom/onesignal/OneSignal;->setExternalUserId(Ljava/lang/String;Ljava/lang/String;Lcom/onesignal/OneSignal$OSExternalUserIdUpdateCompletionHandler;)V

    return-void
.end method

.method public setInAppMessageClickHandler()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 699
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$12;

    invoke-direct {v0, p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$12;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;)V

    invoke-static {v0}, Lcom/onesignal/OneSignal;->setInAppMessageClickHandler(Lcom/onesignal/OneSignal$OSInAppMessageClickHandler;)V

    return-void
.end method

.method public setInAppMessageLifecycleHandler()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 733
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;

    invoke-direct {v0, p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$13;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;)V

    invoke-static {v0}, Lcom/onesignal/OneSignal;->setInAppMessageLifecycleHandler(Lcom/onesignal/OSInAppMessageLifecycleHandler;)V

    return-void
.end method

.method public setLanguage(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/bridge/Callback;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 292
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;

    invoke-direct {v0, p0, p2, p3}, Lcom/geektime/rnonesignalandroid/RNOneSignal$1;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1, v0}, Lcom/onesignal/OneSignal;->setLanguage(Ljava/lang/String;Lcom/onesignal/OneSignal$OSSetLanguageCompletionHandler;)V

    return-void
.end method

.method public setLocationShared(Ljava/lang/Boolean;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 501
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    move-result p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->setLocationShared(Z)V

    return-void
.end method

.method public setLogLevel(II)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 491
    invoke-static {p1, p2}, Lcom/onesignal/OneSignal;->setLogLevel(II)V

    return-void
.end method

.method public setNotificationOpenedHandler()V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 618
    invoke-static {p0}, Lcom/onesignal/OneSignal;->setNotificationOpenedHandler(Lcom/onesignal/OneSignal$OSNotificationOpenedHandler;)V

    return-void
.end method

.method public setNotificationWillShowInForegroundHandler()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 628
    new-instance v0, Lcom/geektime/rnonesignalandroid/RNOneSignal$11;

    invoke-direct {v0, p0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$11;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;)V

    invoke-static {v0}, Lcom/onesignal/OneSignal;->setNotificationWillShowInForegroundHandler(Lcom/onesignal/OneSignal$OSNotificationWillShowInForegroundHandler;)V

    return-void
.end method

.method public setRequiresUserPrivacyConsent(Ljava/lang/Boolean;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 553
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    move-result p1

    invoke-static {p1}, Lcom/onesignal/OneSignal;->setRequiresUserPrivacyConsent(Z)V

    return-void
.end method

.method public setSMSNumber(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    const/4 v0, 0x1

    new-array v0, v0, [Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aput-object p3, v0, v1

    .line 421
    new-instance p3, Lcom/geektime/rnonesignalandroid/RNOneSignal$5;

    invoke-direct {p3, p0, v0}, Lcom/geektime/rnonesignalandroid/RNOneSignal$5;-><init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V

    invoke-static {p1, p2, p3}, Lcom/onesignal/OneSignal;->setSMSNumber(Ljava/lang/String;Ljava/lang/String;Lcom/onesignal/OneSignal$OSSMSUpdateHandler;)V

    return-void
.end method

.method public unsubscribeWhenNotificationsAreDisabled(Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 332
    invoke-static {p1}, Lcom/onesignal/OneSignal;->unsubscribeWhenNotificationsAreDisabled(Z)V

    return-void
.end method

.method public userProvidedPrivacyConsent(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 563
    invoke-static {}, Lcom/onesignal/OneSignal;->userProvidedPrivacyConsent()Z

    move-result v0

    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method
