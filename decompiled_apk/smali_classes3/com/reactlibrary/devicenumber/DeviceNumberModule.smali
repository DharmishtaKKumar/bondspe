.class public Lcom/reactlibrary/devicenumber/DeviceNumberModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "DeviceNumberModule.java"


# static fields
.field private static reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# instance fields
.field private gPromise:Lcom/facebook/react/bridge/Promise;

.field private final mActivityEventListener:Lcom/facebook/react/bridge/ActivityEventListener;


# direct methods
.method constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 38
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 22
    new-instance v0, Lcom/reactlibrary/devicenumber/DeviceNumberModule$1;

    invoke-direct {v0, p0}, Lcom/reactlibrary/devicenumber/DeviceNumberModule$1;-><init>(Lcom/reactlibrary/devicenumber/DeviceNumberModule;)V

    iput-object v0, p0, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->mActivityEventListener:Lcom/facebook/react/bridge/ActivityEventListener;

    .line 39
    sput-object p1, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 40
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactApplicationContext;->addActivityEventListener(Lcom/facebook/react/bridge/ActivityEventListener;)V

    return-void
.end method

.method static synthetic access$000(Lcom/reactlibrary/devicenumber/DeviceNumberModule;)Lcom/facebook/react/bridge/Promise;
    .locals 0

    .line 19
    iget-object p0, p0, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->gPromise:Lcom/facebook/react/bridge/Promise;

    return-object p0
.end method


# virtual methods
.method public get(Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 50
    new-instance v0, Landroid/content/Intent;

    invoke-virtual {p0}, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->getCurrentActivity()Landroid/app/Activity;

    move-result-object v1

    const-class v2, Lcom/reactlibrary/devicenumber/DeviceNumberActivity;

    invoke-direct {v0, v1, v2}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 51
    invoke-virtual {p0}, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->getCurrentActivity()Landroid/app/Activity;

    move-result-object v1

    const/4 v2, 0x1

    invoke-virtual {v1, v0, v2}, Landroid/app/Activity;->startActivityForResult(Landroid/content/Intent;I)V

    .line 52
    iput-object p1, p0, Lcom/reactlibrary/devicenumber/DeviceNumberModule;->gPromise:Lcom/facebook/react/bridge/Promise;

    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "DeviceNumber"

    return-object v0
.end method
