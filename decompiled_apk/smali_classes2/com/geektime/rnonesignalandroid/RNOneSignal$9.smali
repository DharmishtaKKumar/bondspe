.class Lcom/geektime/rnonesignalandroid/RNOneSignal$9;
.super Ljava/lang/Object;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OneSignal$OSExternalUserIdUpdateCompletionHandler;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->setExternalUserId(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

.field final synthetic val$callbackArr:[Lcom/facebook/react/bridge/Callback;

.field final synthetic val$externalId:Ljava/lang/String;


# direct methods
.method constructor <init>(Lcom/geektime/rnonesignalandroid/RNOneSignal;Ljava/lang/String;[Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 569
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    iput-object p2, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$externalId:Ljava/lang/String;

    iput-object p3, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onFailure(Lcom/onesignal/OneSignal$ExternalIdError;)V
    .locals 3

    .line 582
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aget-object v2, v0, v1

    if-eqz v2, :cond_0

    .line 583
    aget-object v0, v0, v1

    const/4 v2, 0x1

    new-array v2, v2, [Ljava/lang/Object;

    invoke-virtual {p1}, Lcom/onesignal/OneSignal$ExternalIdError;->getMessage()Ljava/lang/String;

    move-result-object p1

    aput-object p1, v2, v1

    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 584
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object v0, p1, v1

    :cond_0
    return-void
.end method

.method public onSuccess(Lorg/json/JSONObject;)V
    .locals 3

    .line 572
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "Completed setting external user id: "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    iget-object v1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$externalId:Ljava/lang/String;

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v1, "with results: "

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {p1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    const-string v1, "OneSignal"

    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 574
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aget-object v2, v0, v1

    if-eqz v2, :cond_0

    .line 575
    aget-object v0, v0, v1

    const/4 v2, 0x1

    new-array v2, v2, [Ljava/lang/Object;

    invoke-static {p1}, Lcom/geektime/rnonesignalandroid/RNUtils;->jsonToWritableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    aput-object p1, v2, v1

    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 576
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$9;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object v0, p1, v1

    :cond_0
    return-void
.end method
