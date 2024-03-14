.class final Lio/sentry/android/core/AndroidTransactionProfiler;
.super Ljava/lang/Object;
.source "AndroidTransactionProfiler.java"

# interfaces
.implements Lio/sentry/ITransactionProfiler;


# static fields
.field private static final BUFFER_SIZE_BYTES:I = 0x2dc6c0

.field private static final PROFILING_TIMEOUT_MILLIS:I = 0x7530


# instance fields
.field private volatile activeTransaction:Lio/sentry/ITransaction;

.field private final buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

.field private final context:Landroid/content/Context;

.field private intervalUs:I

.field private isInitialized:Z

.field private final options:Lio/sentry/android/core/SentryAndroidOptions;

.field private final packageInfo:Landroid/content/pm/PackageInfo;

.field private scheduledFinish:Ljava/util/concurrent/Future;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/Future<",
            "*>;"
        }
    .end annotation
.end field

.field private volatile timedOutProfilingData:Lio/sentry/ProfilingTraceData;

.field private traceFile:Ljava/io/File;

.field private traceFilesDir:Ljava/io/File;

.field private transactionStartNanos:J


# direct methods
.method public constructor <init>(Landroid/content/Context;Lio/sentry/android/core/SentryAndroidOptions;Lio/sentry/android/core/BuildInfoProvider;)V
    .locals 2

    .line 57
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x0

    .line 42
    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFile:Ljava/io/File;

    .line 43
    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFilesDir:Ljava/io/File;

    .line 44
    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->scheduledFinish:Ljava/util/concurrent/Future;

    .line 45
    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->activeTransaction:Lio/sentry/ITransaction;

    .line 46
    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->timedOutProfilingData:Lio/sentry/ProfilingTraceData;

    const-wide/16 v0, 0x0

    .line 51
    iput-wide v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->transactionStartNanos:J

    const/4 v0, 0x0

    .line 52
    iput-boolean v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->isInitialized:Z

    const-string v0, "The application context is required"

    .line 58
    invoke-static {p1, v0}, Lio/sentry/util/Objects;->requireNonNull(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/content/Context;

    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->context:Landroid/content/Context;

    const-string v0, "SentryAndroidOptions is required"

    .line 59
    invoke-static {p2, v0}, Lio/sentry/util/Objects;->requireNonNull(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p2

    check-cast p2, Lio/sentry/android/core/SentryAndroidOptions;

    iput-object p2, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    const-string v0, "The BuildInfoProvider is required."

    .line 61
    invoke-static {p3, v0}, Lio/sentry/util/Objects;->requireNonNull(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/Object;

    move-result-object p3

    check-cast p3, Lio/sentry/android/core/BuildInfoProvider;

    iput-object p3, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    .line 62
    invoke-virtual {p2}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object p2

    invoke-static {p1, p2}, Lio/sentry/android/core/ContextUtils;->getPackageInfo(Landroid/content/Context;Lio/sentry/ILogger;)Landroid/content/pm/PackageInfo;

    move-result-object p1

    iput-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->packageInfo:Landroid/content/pm/PackageInfo;

    return-void
.end method

.method private getMemInfo()Landroid/app/ActivityManager$MemoryInfo;
    .locals 5

    const-string v0, "Error getting MemoryInfo."

    const/4 v1, 0x0

    .line 259
    :try_start_0
    iget-object v2, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->context:Landroid/content/Context;

    const-string v3, "activity"

    invoke-virtual {v2, v3}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Landroid/app/ActivityManager;

    .line 260
    new-instance v3, Landroid/app/ActivityManager$MemoryInfo;

    invoke-direct {v3}, Landroid/app/ActivityManager$MemoryInfo;-><init>()V

    if-eqz v2, :cond_0

    .line 262
    invoke-virtual {v2, v3}, Landroid/app/ActivityManager;->getMemoryInfo(Landroid/app/ActivityManager$MemoryInfo;)V

    return-object v3

    .line 265
    :cond_0
    iget-object v2, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v2}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v2

    sget-object v3, Lio/sentry/SentryLevel;->INFO:Lio/sentry/SentryLevel;

    const/4 v4, 0x0

    new-array v4, v4, [Ljava/lang/Object;

    invoke-interface {v2, v3, v0, v4}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    return-object v1

    :catchall_0
    move-exception v2

    .line 268
    iget-object v3, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v3}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v3

    sget-object v4, Lio/sentry/SentryLevel;->ERROR:Lio/sentry/SentryLevel;

    invoke-interface {v3, v4, v0, v2}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;Ljava/lang/Throwable;)V

    return-object v1
.end method

.method private init()V
    .locals 5

    .line 67
    iget-boolean v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->isInitialized:Z

    if-eqz v0, :cond_0

    return-void

    :cond_0
    const/4 v0, 0x1

    .line 70
    iput-boolean v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->isInitialized:Z

    .line 71
    iget-object v1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v1}, Lio/sentry/android/core/SentryAndroidOptions;->getProfilingTracesDirPath()Ljava/lang/String;

    move-result-object v1

    .line 72
    iget-object v2, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v2}, Lio/sentry/android/core/SentryAndroidOptions;->isProfilingEnabled()Z

    move-result v2

    const/4 v3, 0x0

    if-nez v2, :cond_1

    .line 73
    iget-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v0

    sget-object v1, Lio/sentry/SentryLevel;->INFO:Lio/sentry/SentryLevel;

    new-array v2, v3, [Ljava/lang/Object;

    const-string v3, "Profiling is disabled in options."

    invoke-interface {v0, v1, v3, v2}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V

    return-void

    :cond_1
    if-nez v1, :cond_2

    .line 77
    iget-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 78
    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v0

    sget-object v1, Lio/sentry/SentryLevel;->WARNING:Lio/sentry/SentryLevel;

    new-array v2, v3, [Ljava/lang/Object;

    const-string v3, "Disabling profiling because no profiling traces dir path is defined in options."

    .line 79
    invoke-interface {v0, v1, v3, v2}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V

    return-void

    .line 84
    :cond_2
    iget-object v2, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v2}, Lio/sentry/android/core/SentryAndroidOptions;->getProfilingTracesHz()I

    move-result v2

    if-gtz v2, :cond_3

    .line 86
    iget-object v1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 87
    invoke-virtual {v1}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v1

    sget-object v4, Lio/sentry/SentryLevel;->WARNING:Lio/sentry/SentryLevel;

    new-array v0, v0, [Ljava/lang/Object;

    .line 91
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v2

    aput-object v2, v0, v3

    const-string v2, "Disabling profiling because trace rate is set to %d"

    .line 88
    invoke-interface {v1, v4, v2, v0}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V

    return-void

    .line 94
    :cond_3
    sget-object v0, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    const-wide/16 v3, 0x1

    invoke-virtual {v0, v3, v4}, Ljava/util/concurrent/TimeUnit;->toMicros(J)J

    move-result-wide v3

    long-to-int v0, v3

    div-int/2addr v0, v2

    iput v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->intervalUs:I

    .line 95
    new-instance v0, Ljava/io/File;

    invoke-direct {v0, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFilesDir:Ljava/io/File;

    return-void
.end method

.method static synthetic lambda$onTransactionFinish$1()Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/lang/Exception;
        }
    .end annotation

    .line 240
    invoke-static {}, Lio/sentry/android/core/internal/util/CpuInfoUtils;->getInstance()Lio/sentry/android/core/internal/util/CpuInfoUtils;

    move-result-object v0

    invoke-virtual {v0}, Lio/sentry/android/core/internal/util/CpuInfoUtils;->readMaxFrequencies()Ljava/util/List;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public synthetic lambda$onTransactionStart$0$io-sentry-android-core-AndroidTransactionProfiler(Lio/sentry/ITransaction;)V
    .locals 0

    .line 141
    invoke-virtual {p0, p1}, Lio/sentry/android/core/AndroidTransactionProfiler;->onTransactionFinish(Lio/sentry/ITransaction;)Lio/sentry/ProfilingTraceData;

    move-result-object p1

    iput-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->timedOutProfilingData:Lio/sentry/ProfilingTraceData;

    return-void
.end method

.method public declared-synchronized onTransactionFinish(Lio/sentry/ITransaction;)Lio/sentry/ProfilingTraceData;
    .locals 24

    move-object/from16 v1, p0

    monitor-enter p0

    .line 155
    :try_start_0
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    invoke-virtual {v0}, Lio/sentry/android/core/BuildInfoProvider;->getSdkInfoVersion()I

    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    const/16 v2, 0x15

    const/4 v3, 0x0

    if-ge v0, v2, :cond_0

    monitor-exit p0

    return-object v3

    .line 157
    :cond_0
    :try_start_1
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->activeTransaction:Lio/sentry/ITransaction;

    .line 158
    iget-object v2, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->timedOutProfilingData:Lio/sentry/ProfilingTraceData;

    const/4 v4, 0x2

    const/4 v5, 0x1

    const/4 v6, 0x0

    if-nez v0, :cond_3

    if-eqz v2, :cond_2

    .line 167
    invoke-virtual {v2}, Lio/sentry/ProfilingTraceData;->getTraceId()Ljava/lang/String;

    move-result-object v0

    .line 168
    invoke-interface/range {p1 .. p1}, Lio/sentry/ITransaction;->getSpanContext()Lio/sentry/SpanContext;

    move-result-object v7

    invoke-virtual {v7}, Lio/sentry/SpanContext;->getTraceId()Lio/sentry/protocol/SentryId;

    move-result-object v7

    invoke-virtual {v7}, Lio/sentry/protocol/SentryId;->toString()Ljava/lang/String;

    move-result-object v7

    invoke-virtual {v0, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 169
    iput-object v3, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->timedOutProfilingData:Lio/sentry/ProfilingTraceData;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 170
    monitor-exit p0

    return-object v2

    .line 173
    :cond_1
    :try_start_2
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 174
    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v0

    sget-object v7, Lio/sentry/SentryLevel;->ERROR:Lio/sentry/SentryLevel;

    const-string v8, "Profiling data with id %s exists but doesn\'t match the closing transaction %s"

    new-array v4, v4, [Ljava/lang/Object;

    .line 178
    invoke-virtual {v2}, Lio/sentry/ProfilingTraceData;->getTraceId()Ljava/lang/String;

    move-result-object v2

    aput-object v2, v4, v6

    .line 179
    invoke-interface/range {p1 .. p1}, Lio/sentry/ITransaction;->getSpanContext()Lio/sentry/SpanContext;

    move-result-object v2

    invoke-virtual {v2}, Lio/sentry/SpanContext;->getTraceId()Lio/sentry/protocol/SentryId;

    move-result-object v2

    invoke-virtual {v2}, Lio/sentry/protocol/SentryId;->toString()Ljava/lang/String;

    move-result-object v2

    aput-object v2, v4, v5

    .line 175
    invoke-interface {v0, v7, v8, v4}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 180
    monitor-exit p0

    return-object v3

    .line 184
    :cond_2
    :try_start_3
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 185
    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v0

    sget-object v2, Lio/sentry/SentryLevel;->INFO:Lio/sentry/SentryLevel;

    const-string v4, "Transaction %s finished, but profiling never started for it. Skipping"

    new-array v5, v5, [Ljava/lang/Object;

    .line 189
    invoke-interface/range {p1 .. p1}, Lio/sentry/ITransaction;->getSpanContext()Lio/sentry/SpanContext;

    move-result-object v7

    invoke-virtual {v7}, Lio/sentry/SpanContext;->getTraceId()Lio/sentry/protocol/SentryId;

    move-result-object v7

    invoke-virtual {v7}, Lio/sentry/protocol/SentryId;->toString()Ljava/lang/String;

    move-result-object v7

    aput-object v7, v5, v6

    .line 186
    invoke-interface {v0, v2, v4, v5}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 190
    monitor-exit p0

    return-object v3

    :cond_3
    move-object/from16 v2, p1

    if-eq v0, v2, :cond_4

    .line 194
    :try_start_4
    iget-object v7, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 195
    invoke-virtual {v7}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v7

    sget-object v8, Lio/sentry/SentryLevel;->DEBUG:Lio/sentry/SentryLevel;

    const-string v9, "Transaction %s finished, but profiling was started by transaction %s. Skipping"

    new-array v4, v4, [Ljava/lang/Object;

    .line 199
    invoke-interface/range {p1 .. p1}, Lio/sentry/ITransaction;->getSpanContext()Lio/sentry/SpanContext;

    move-result-object v2

    invoke-virtual {v2}, Lio/sentry/SpanContext;->getTraceId()Lio/sentry/protocol/SentryId;

    move-result-object v2

    invoke-virtual {v2}, Lio/sentry/protocol/SentryId;->toString()Ljava/lang/String;

    move-result-object v2

    aput-object v2, v4, v6

    .line 200
    invoke-interface {v0}, Lio/sentry/ITransaction;->getSpanContext()Lio/sentry/SpanContext;

    move-result-object v0

    invoke-virtual {v0}, Lio/sentry/SpanContext;->getTraceId()Lio/sentry/protocol/SentryId;

    move-result-object v0

    invoke-virtual {v0}, Lio/sentry/protocol/SentryId;->toString()Ljava/lang/String;

    move-result-object v0

    aput-object v0, v4, v5

    .line 196
    invoke-interface {v7, v8, v9, v4}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 201
    monitor-exit p0

    return-object v3

    .line 204
    :cond_4
    :try_start_5
    invoke-static {}, Landroid/os/Debug;->stopMethodTracing()V

    .line 205
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    move-result-wide v7

    iget-wide v9, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->transactionStartNanos:J

    sub-long/2addr v7, v9

    .line 207
    iput-object v3, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->activeTransaction:Lio/sentry/ITransaction;

    .line 209
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->scheduledFinish:Ljava/util/concurrent/Future;

    if-eqz v0, :cond_5

    .line 210
    invoke-interface {v0, v5}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 211
    iput-object v3, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->scheduledFinish:Ljava/util/concurrent/Future;

    .line 214
    :cond_5
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFile:Ljava/io/File;

    if-nez v0, :cond_6

    .line 215
    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object v0

    sget-object v2, Lio/sentry/SentryLevel;->ERROR:Lio/sentry/SentryLevel;

    const-string v4, "Trace file does not exists"

    new-array v5, v6, [Ljava/lang/Object;

    invoke-interface {v0, v2, v4, v5}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 216
    monitor-exit p0

    return-object v3

    :cond_6
    :try_start_6
    const-string v0, ""

    const-string v3, ""

    const-string v4, "0"

    .line 222
    invoke-direct/range {p0 .. p0}, Lio/sentry/android/core/AndroidTransactionProfiler;->getMemInfo()Landroid/app/ActivityManager$MemoryInfo;

    move-result-object v5

    .line 223
    iget-object v9, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->packageInfo:Landroid/content/pm/PackageInfo;

    if-eqz v9, :cond_7

    .line 224
    invoke-static {v9}, Lio/sentry/android/core/ContextUtils;->getVersionName(Landroid/content/pm/PackageInfo;)Ljava/lang/String;

    move-result-object v0

    .line 225
    iget-object v3, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->packageInfo:Landroid/content/pm/PackageInfo;

    invoke-static {v3}, Lio/sentry/android/core/ContextUtils;->getVersionCode(Landroid/content/pm/PackageInfo;)Ljava/lang/String;

    move-result-object v3

    :cond_7
    move-object/from16 v21, v0

    move-object/from16 v22, v3

    if-eqz v5, :cond_8

    .line 228
    iget-wide v3, v5, Landroid/app/ActivityManager$MemoryInfo;->totalMem:J

    invoke-static {v3, v4}, Ljava/lang/Long;->toString(J)Ljava/lang/String;

    move-result-object v0

    move-object/from16 v19, v0

    goto :goto_0

    :cond_8
    move-object/from16 v19, v4

    .line 230
    :goto_0
    sget-object v0, Landroid/os/Build;->SUPPORTED_ABIS:[Ljava/lang/String;

    .line 234
    new-instance v3, Lio/sentry/ProfilingTraceData;

    iget-object v9, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFile:Ljava/io/File;

    .line 237
    invoke-static {v7, v8}, Ljava/lang/Long;->toString(J)Ljava/lang/String;

    move-result-object v11

    iget-object v4, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    .line 238
    invoke-virtual {v4}, Lio/sentry/android/core/BuildInfoProvider;->getSdkInfoVersion()I

    move-result v12

    if-eqz v0, :cond_9

    .line 239
    array-length v4, v0

    if-lez v4, :cond_9

    aget-object v0, v0, v6

    goto :goto_1

    :cond_9
    const-string v0, ""

    :goto_1
    move-object v13, v0

    sget-object v14, Lio/sentry/android/core/AndroidTransactionProfiler$$ExternalSyntheticLambda1;->INSTANCE:Lio/sentry/android/core/AndroidTransactionProfiler$$ExternalSyntheticLambda1;

    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    .line 241
    invoke-virtual {v0}, Lio/sentry/android/core/BuildInfoProvider;->getManufacturer()Ljava/lang/String;

    move-result-object v15

    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    .line 242
    invoke-virtual {v0}, Lio/sentry/android/core/BuildInfoProvider;->getModel()Ljava/lang/String;

    move-result-object v16

    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    .line 243
    invoke-virtual {v0}, Lio/sentry/android/core/BuildInfoProvider;->getVersionRelease()Ljava/lang/String;

    move-result-object v17

    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    .line 244
    invoke-virtual {v0}, Lio/sentry/android/core/BuildInfoProvider;->isEmulator()Ljava/lang/Boolean;

    move-result-object v18

    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 246
    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getProguardUuid()Ljava/lang/String;

    move-result-object v20

    iget-object v0, v1, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 249
    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getEnvironment()Ljava/lang/String;

    move-result-object v23

    move-object v8, v3

    move-object/from16 v10, p1

    invoke-direct/range {v8 .. v23}, Lio/sentry/ProfilingTraceData;-><init>(Ljava/io/File;Lio/sentry/ITransaction;Ljava/lang/String;ILjava/lang/String;Ljava/util/concurrent/Callable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 234
    monitor-exit p0

    return-object v3

    :catchall_0
    move-exception v0

    monitor-exit p0

    throw v0
.end method

.method public declared-synchronized onTransactionStart(Lio/sentry/ITransaction;)V
    .locals 6

    monitor-enter p0

    .line 103
    :try_start_0
    iget-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->buildInfoProvider:Lio/sentry/android/core/BuildInfoProvider;

    invoke-virtual {v0}, Lio/sentry/android/core/BuildInfoProvider;->getSdkInfoVersion()I

    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    const/16 v1, 0x15

    if-ge v0, v1, :cond_0

    monitor-exit p0

    return-void

    .line 106
    :cond_0
    :try_start_1
    invoke-direct {p0}, Lio/sentry/android/core/AndroidTransactionProfiler;->init()V

    .line 110
    iget-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFilesDir:Ljava/io/File;

    if-eqz v0, :cond_4

    iget v1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->intervalUs:I

    if-eqz v1, :cond_4

    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v0

    if-nez v0, :cond_1

    goto/16 :goto_0

    .line 115
    :cond_1
    iget-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->activeTransaction:Lio/sentry/ITransaction;

    const/4 v1, 0x0

    const/4 v2, 0x1

    if-eqz v0, :cond_2

    .line 116
    iget-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 117
    invoke-virtual {p1}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object p1

    sget-object v0, Lio/sentry/SentryLevel;->WARNING:Lio/sentry/SentryLevel;

    const-string v3, "Profiling is already active and was started by transaction %s"

    new-array v2, v2, [Ljava/lang/Object;

    iget-object v4, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->activeTransaction:Lio/sentry/ITransaction;

    .line 121
    invoke-interface {v4}, Lio/sentry/ITransaction;->getSpanContext()Lio/sentry/SpanContext;

    move-result-object v4

    invoke-virtual {v4}, Lio/sentry/SpanContext;->getTraceId()Lio/sentry/protocol/SentryId;

    move-result-object v4

    invoke-virtual {v4}, Lio/sentry/protocol/SentryId;->toString()Ljava/lang/String;

    move-result-object v4

    aput-object v4, v2, v1

    .line 118
    invoke-interface {p1, v0, v3, v2}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 122
    monitor-exit p0

    return-void

    .line 125
    :cond_2
    :try_start_2
    new-instance v0, Ljava/io/File;

    iget-object v3, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFilesDir:Ljava/io/File;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    move-result-object v5

    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v5, ".trace"

    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    invoke-direct {v0, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    iput-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFile:Ljava/io/File;

    .line 127
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_3

    .line 128
    iget-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 129
    invoke-virtual {p1}, Lio/sentry/android/core/SentryAndroidOptions;->getLogger()Lio/sentry/ILogger;

    move-result-object p1

    sget-object v0, Lio/sentry/SentryLevel;->DEBUG:Lio/sentry/SentryLevel;

    const-string v3, "Trace file already exists: %s"

    new-array v2, v2, [Ljava/lang/Object;

    iget-object v4, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFile:Ljava/io/File;

    .line 130
    invoke-virtual {v4}, Ljava/io/File;->getPath()Ljava/lang/String;

    move-result-object v4

    aput-object v4, v2, v1

    invoke-interface {p1, v0, v3, v2}, Lio/sentry/ILogger;->log(Lio/sentry/SentryLevel;Ljava/lang/String;[Ljava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 131
    monitor-exit p0

    return-void

    .line 133
    :cond_3
    :try_start_3
    iput-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->activeTransaction:Lio/sentry/ITransaction;

    .line 137
    iget-object v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->options:Lio/sentry/android/core/SentryAndroidOptions;

    .line 139
    invoke-virtual {v0}, Lio/sentry/android/core/SentryAndroidOptions;->getExecutorService()Lio/sentry/ISentryExecutorService;

    move-result-object v0

    new-instance v1, Lio/sentry/android/core/AndroidTransactionProfiler$$ExternalSyntheticLambda0;

    invoke-direct {v1, p0, p1}, Lio/sentry/android/core/AndroidTransactionProfiler$$ExternalSyntheticLambda0;-><init>(Lio/sentry/android/core/AndroidTransactionProfiler;Lio/sentry/ITransaction;)V

    const-wide/16 v2, 0x7530

    .line 140
    invoke-interface {v0, v1, v2, v3}, Lio/sentry/ISentryExecutorService;->schedule(Ljava/lang/Runnable;J)Ljava/util/concurrent/Future;

    move-result-object p1

    iput-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->scheduledFinish:Ljava/util/concurrent/Future;

    .line 144
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    move-result-wide v0

    iput-wide v0, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->transactionStartNanos:J

    .line 145
    iget-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->traceFile:Ljava/io/File;

    invoke-virtual {p1}, Ljava/io/File;->getPath()Ljava/lang/String;

    move-result-object p1

    const v0, 0x2dc6c0

    iget v1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->intervalUs:I

    invoke-static {p1, v0, v1}, Landroid/os/Debug;->startMethodTracingSampling(Ljava/lang/String;II)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 146
    monitor-exit p0

    return-void

    .line 111
    :cond_4
    :goto_0
    monitor-exit p0

    return-void

    :catchall_0
    move-exception p1

    monitor-exit p0

    throw p1
.end method

.method setTimedOutProfilingData(Lio/sentry/ProfilingTraceData;)V
    .locals 0

    .line 275
    iput-object p1, p0, Lio/sentry/android/core/AndroidTransactionProfiler;->timedOutProfilingData:Lio/sentry/ProfilingTraceData;

    return-void
.end method
