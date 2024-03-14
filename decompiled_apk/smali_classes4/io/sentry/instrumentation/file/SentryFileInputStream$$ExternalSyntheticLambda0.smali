.class public final synthetic Lio/sentry/instrumentation/file/SentryFileInputStream$$ExternalSyntheticLambda0;
.super Ljava/lang/Object;

# interfaces
.implements Lio/sentry/instrumentation/file/FileIOSpanManager$FileIOCallable;


# instance fields
.field public final synthetic f$0:Lio/sentry/instrumentation/file/SentryFileInputStream;

.field public final synthetic f$1:J


# direct methods
.method public synthetic constructor <init>(Lio/sentry/instrumentation/file/SentryFileInputStream;J)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lio/sentry/instrumentation/file/SentryFileInputStream$$ExternalSyntheticLambda0;->f$0:Lio/sentry/instrumentation/file/SentryFileInputStream;

    iput-wide p2, p0, Lio/sentry/instrumentation/file/SentryFileInputStream$$ExternalSyntheticLambda0;->f$1:J

    return-void
.end method


# virtual methods
.method public final call()Ljava/lang/Object;
    .locals 3

    iget-object v0, p0, Lio/sentry/instrumentation/file/SentryFileInputStream$$ExternalSyntheticLambda0;->f$0:Lio/sentry/instrumentation/file/SentryFileInputStream;

    iget-wide v1, p0, Lio/sentry/instrumentation/file/SentryFileInputStream$$ExternalSyntheticLambda0;->f$1:J

    invoke-virtual {v0, v1, v2}, Lio/sentry/instrumentation/file/SentryFileInputStream;->lambda$skip$3$io-sentry-instrumentation-file-SentryFileInputStream(J)Ljava/lang/Long;

    move-result-object v0

    return-object v0
.end method
