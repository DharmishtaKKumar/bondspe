.class Lcom/geektime/rnonesignalandroid/RNOneSignal$3;
.super Ljava/lang/Object;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OneSignal$EmailUpdateHandler;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->setEmail(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

.field final synthetic val$callbackArr:[Lcom/facebook/react/bridge/Callback;


# direct methods
.method constructor <init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;[Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 369
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    iput-object p2, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onFailure(Lcom/onesignal/OneSignal$EmailUpdateError;)V
    .locals 4

    .line 381
    :try_start_0
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aget-object v2, v0, v1

    if-eqz v2, :cond_0

    .line 382
    aget-object v0, v0, v1

    const/4 v2, 0x1

    new-array v2, v2, [Ljava/lang/Object;

    iget-object v3, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    invoke-virtual {p1}, Lcom/onesignal/OneSignal$EmailUpdateError;->getMessage()Ljava/lang/String;

    move-result-object p1

    invoke-static {v3, p1}, Lcom/geektime/rnonesignalandroid/RNOneSignal;->access$000(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object p1

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    aput-object p1, v2, v1

    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 383
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object v0, p1, v1
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_0

    :catch_0
    move-exception p1

    .line 386
    invoke-virtual {p1}, Lorg/json/JSONException;->printStackTrace()V

    :cond_0
    :goto_0
    return-void
.end method

.method public onSuccess()V
    .locals 3

    .line 372
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aget-object v2, v0, v1

    if-eqz v2, :cond_0

    .line 373
    aget-object v0, v0, v1

    new-array v2, v1, [Ljava/lang/Object;

    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 374
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$3;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v2, 0x0

    aput-object v2, v0, v1

    :cond_0
    return-void
.end method
