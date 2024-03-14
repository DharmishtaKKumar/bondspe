.class Lcom/faizal/OtpVerify/OtpVerifyModule$2;
.super Ljava/lang/Object;
.source "OtpVerifyModule.java"

# interfaces
.implements Lcom/google/android/gms/tasks/OnCompleteListener;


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
        "Lcom/google/android/gms/tasks/OnCompleteListener<",
        "Ljava/lang/Void;",
        ">;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;


# direct methods
.method constructor <init>(Lcom/faizal/OtpVerify/OtpVerifyModule;)V
    .locals 0

    .line 139
    iput-object p1, p0, Lcom/faizal/OtpVerify/OtpVerifyModule$2;->this$0:Lcom/faizal/OtpVerify/OtpVerifyModule;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onComplete(Lcom/google/android/gms/tasks/Task;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/google/android/gms/tasks/Task<",
            "Ljava/lang/Void;",
            ">;)V"
        }
    .end annotation

    .line 142
    invoke-static {}, Lcom/faizal/OtpVerify/OtpVerifyModule;->access$000()Ljava/lang/String;

    move-result-object p1

    const-string v0, "sms listener complete"

    invoke-static {p1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    return-void
.end method
