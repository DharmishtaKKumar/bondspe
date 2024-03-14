.class public final Lio/sentry/TransactionOptions;
.super Ljava/lang/Object;
.source "TransactionOptions.java"


# instance fields
.field private bindToScope:Z

.field private customSamplingContext:Lio/sentry/CustomSamplingContext;

.field private idleTimeout:Ljava/lang/Long;

.field private startTimestamp:Ljava/util/Date;

.field private transactionFinishedCallback:Lio/sentry/TransactionFinishedCallback;

.field private trimEnd:Z

.field private waitForChildren:Z


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 8
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x0

    .line 10
    iput-object v0, p0, Lio/sentry/TransactionOptions;->customSamplingContext:Lio/sentry/CustomSamplingContext;

    const/4 v1, 0x0

    .line 11
    iput-boolean v1, p0, Lio/sentry/TransactionOptions;->bindToScope:Z

    .line 12
    iput-object v0, p0, Lio/sentry/TransactionOptions;->startTimestamp:Ljava/util/Date;

    .line 13
    iput-boolean v1, p0, Lio/sentry/TransactionOptions;->waitForChildren:Z

    .line 14
    iput-object v0, p0, Lio/sentry/TransactionOptions;->idleTimeout:Ljava/lang/Long;

    .line 15
    iput-boolean v1, p0, Lio/sentry/TransactionOptions;->trimEnd:Z

    .line 16
    iput-object v0, p0, Lio/sentry/TransactionOptions;->transactionFinishedCallback:Lio/sentry/TransactionFinishedCallback;

    return-void
.end method


# virtual methods
.method public getCustomSamplingContext()Lio/sentry/CustomSamplingContext;
    .locals 1

    .line 19
    iget-object v0, p0, Lio/sentry/TransactionOptions;->customSamplingContext:Lio/sentry/CustomSamplingContext;

    return-object v0
.end method

.method public getIdleTimeout()Ljava/lang/Long;
    .locals 1

    .line 51
    iget-object v0, p0, Lio/sentry/TransactionOptions;->idleTimeout:Ljava/lang/Long;

    return-object v0
.end method

.method public getStartTimestamp()Ljava/util/Date;
    .locals 1

    .line 35
    iget-object v0, p0, Lio/sentry/TransactionOptions;->startTimestamp:Ljava/util/Date;

    return-object v0
.end method

.method public getTransactionFinishedCallback()Lio/sentry/TransactionFinishedCallback;
    .locals 1

    .line 67
    iget-object v0, p0, Lio/sentry/TransactionOptions;->transactionFinishedCallback:Lio/sentry/TransactionFinishedCallback;

    return-object v0
.end method

.method public isBindToScope()Z
    .locals 1

    .line 27
    iget-boolean v0, p0, Lio/sentry/TransactionOptions;->bindToScope:Z

    return v0
.end method

.method public isTrimEnd()Z
    .locals 1

    .line 59
    iget-boolean v0, p0, Lio/sentry/TransactionOptions;->trimEnd:Z

    return v0
.end method

.method public isWaitForChildren()Z
    .locals 1

    .line 43
    iget-boolean v0, p0, Lio/sentry/TransactionOptions;->waitForChildren:Z

    return v0
.end method

.method public setBindToScope(Z)V
    .locals 0

    .line 31
    iput-boolean p1, p0, Lio/sentry/TransactionOptions;->bindToScope:Z

    return-void
.end method

.method public setCustomSamplingContext(Lio/sentry/CustomSamplingContext;)V
    .locals 0

    .line 23
    iput-object p1, p0, Lio/sentry/TransactionOptions;->customSamplingContext:Lio/sentry/CustomSamplingContext;

    return-void
.end method

.method public setIdleTimeout(Ljava/lang/Long;)V
    .locals 0

    .line 55
    iput-object p1, p0, Lio/sentry/TransactionOptions;->idleTimeout:Ljava/lang/Long;

    return-void
.end method

.method public setStartTimestamp(Ljava/util/Date;)V
    .locals 0

    .line 39
    iput-object p1, p0, Lio/sentry/TransactionOptions;->startTimestamp:Ljava/util/Date;

    return-void
.end method

.method public setTransactionFinishedCallback(Lio/sentry/TransactionFinishedCallback;)V
    .locals 0

    .line 72
    iput-object p1, p0, Lio/sentry/TransactionOptions;->transactionFinishedCallback:Lio/sentry/TransactionFinishedCallback;

    return-void
.end method

.method public setTrimEnd(Z)V
    .locals 0

    .line 63
    iput-boolean p1, p0, Lio/sentry/TransactionOptions;->trimEnd:Z

    return-void
.end method

.method public setWaitForChildren(Z)V
    .locals 0

    .line 47
    iput-boolean p1, p0, Lio/sentry/TransactionOptions;->waitForChildren:Z

    return-void
.end method
