.class public Lcom/github/wuxudong/rncharts/charts/DateFormatter;
.super Lcom/github/mikephil/charting/formatter/ValueFormatter;
.source "DateFormatter.java"


# instance fields
.field private mFormat:Ljava/text/DateFormat;

.field private since:J

.field private timeUnit:Ljava/util/concurrent/TimeUnit;


# direct methods
.method public constructor <init>(Ljava/lang/String;JLjava/util/concurrent/TimeUnit;Ljava/util/Locale;)V
    .locals 2

    .line 22
    invoke-direct {p0}, Lcom/github/mikephil/charting/formatter/ValueFormatter;-><init>()V

    const-wide/16 v0, 0x0

    .line 18
    iput-wide v0, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->since:J

    .line 23
    new-instance v0, Ljava/text/SimpleDateFormat;

    invoke-direct {v0, p1, p5}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->mFormat:Ljava/text/DateFormat;

    .line 25
    iput-wide p2, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->since:J

    .line 27
    iput-object p4, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->timeUnit:Ljava/util/concurrent/TimeUnit;

    return-void
.end method


# virtual methods
.method public getFormattedValue(F)Ljava/lang/String;
    .locals 7

    .line 32
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->mFormat:Ljava/text/DateFormat;

    new-instance v1, Ljava/util/Date;

    iget-wide v2, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->since:J

    iget-object v4, p0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;->timeUnit:Ljava/util/concurrent/TimeUnit;

    float-to-long v5, p1

    invoke-virtual {v4, v5, v6}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    move-result-wide v4

    add-long/2addr v2, v4

    invoke-direct {v1, v2, v3}, Ljava/util/Date;-><init>(J)V

    invoke-virtual {v0, v1}, Ljava/text/DateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method
