.class Lcom/geektime/rnonesignalandroid/RNOneSignal$7;
.super Ljava/lang/Object;
.source "RNOneSignal.java"

# interfaces
.implements Lcom/onesignal/OneSignal$PromptForPushNotificationPermissionResponseHandler;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/geektime/rnonesignalandroid/RNOneSignal;->promptForPushNotificationsWithUserResponse(ZLcom/facebook/react/bridge/Callback;)V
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

    .line 473
    iput-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$7;->this$0:Lcom/geektime/rnonesignalandroid/RNOneSignal;

    iput-object p2, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$7;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public response(Z)V
    .locals 3

    .line 476
    iget-object v0, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$7;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v1, 0x0

    aget-object v2, v0, v1

    if-eqz v2, :cond_0

    .line 477
    aget-object v0, v0, v1

    const/4 v2, 0x1

    new-array v2, v2, [Ljava/lang/Object;

    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object p1

    aput-object p1, v2, v1

    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 478
    iget-object p1, p0, Lcom/geektime/rnonesignalandroid/RNOneSignal$7;->val$callbackArr:[Lcom/facebook/react/bridge/Callback;

    const/4 v0, 0x0

    aput-object v0, p1, v1

    :cond_0
    return-void
.end method
