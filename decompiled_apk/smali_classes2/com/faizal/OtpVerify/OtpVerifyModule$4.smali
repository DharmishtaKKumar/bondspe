.class Lcom/faizal/OtpVerify/OtpVerifyModule$4;
.super Ljava/lang/Object;
.source "OtpVerifyModule.java"

# interfaces
.implements Lcom/google/android/gms/tasks/OnFailureListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/faizal/OtpVerify/OtpVerifyModule;->requestOtp(Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;

.field final synthetic val$promise:Lcom/facebook/react/bridge/Promise;


# direct methods
.method constructor <init>(Lcom/faizal/OtpVerify/OtpVerifyModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 153
    iput-object p1, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$4;->this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;

    iput-object p2, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$4;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onFailure(Ljava/lang/Exception;)V
    .locals 2

    .line 156
    invoke-static {}, Lcom/faizal/OtpVerify/OtpVerifyModule;->access$000()Ljava/lang/String;

    move-result-object v0

    const-string v1, "Could not start sms listener"

    invoke-static {v0, v1, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 157
    iget-object v0, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$4;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-interface {v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/Throwable;)V

    return-void
.end method
