.class Lcom/faizal/OtpVerify/OtpVerifyModule$3;
.super Ljava/lang/Object;
.source "OtpVerifyModule.java"

# interfaces
.implements Lcom/google/android/gms/tasks/OnSuccessListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/faizal/OtpVerify/OtpVerifyModule;->requestOtp(Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lcom/google/android/gms/tasks/OnSuccessListener<",
        "Ljava/lang/Void;",
        ">;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;

.field final synthetic val$promise:Lcom/facebook/react/bridge/Promise;


# direct methods
.method constructor <init>(Lcom/faizal/OtpVerify/OtpVerifyModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 145
    iput-object p1, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$3;->this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;

    iput-object p2, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$3;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public bridge synthetic onSuccess(Ljava/lang/Object;)V
    .locals 0

    .line 145
    check-cast p1, Ljava/lang/Void;

    invoke-virtual {p0, p1}, Lcom/faizal/OtpVerify/OtpVerifyModule$3;->onSuccess(Ljava/lang/Void;)V

    return-void
.end method

.method public onSuccess(Ljava/lang/Void;)V
    .locals 1

    .line 148
    invoke-static {}, Lcom/faizal/OtpVerify/OtpVerifyModule;->access$000()Ljava/lang/String;

    move-result-object p1

    const-string v0, "started sms listener"

    invoke-static {p1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 149
    iget-object p1, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$3;->val$promise:Lcom/facebook/react/bridge/Promise;

    const/4 v0, 0x1

    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method
