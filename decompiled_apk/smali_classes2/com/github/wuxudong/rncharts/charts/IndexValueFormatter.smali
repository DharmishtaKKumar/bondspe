.class public Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;
.super Lcom/github/mikephil/charting/formatter/ValueFormatter;
.source "IndexValueFormatter.java"


# instance fields
.field private mValueCount:I

.field private mValues:[Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 24
    invoke-direct {p0}, Lcom/github/mikephil/charting/formatter/ValueFormatter;-><init>()V

    const/4 v0, 0x0

    new-array v1, v0, [Ljava/lang/String;

    .line 17
    iput-object v1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValues:[Ljava/lang/String;

    .line 18
    iput v0, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValueCount:I

    return-void
.end method

.method public constructor <init>(Ljava/util/Collection;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Collection<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 42
    invoke-direct {p0}, Lcom/github/mikephil/charting/formatter/ValueFormatter;-><init>()V

    const/4 v0, 0x0

    new-array v1, v0, [Ljava/lang/String;

    .line 17
    iput-object v1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValues:[Ljava/lang/String;

    .line 18
    iput v0, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValueCount:I

    if-eqz p1, :cond_0

    .line 44
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    move-result v0

    new-array v0, v0, [Ljava/lang/String;

    invoke-interface {p1, v0}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    move-result-object p1

    check-cast p1, [Ljava/lang/String;

    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->setValues([Ljava/lang/String;)V

    :cond_0
    return-void
.end method

.method public constructor <init>([Ljava/lang/String;)V
    .locals 2

    .line 32
    invoke-direct {p0}, Lcom/github/mikephil/charting/formatter/ValueFormatter;-><init>()V

    const/4 v0, 0x0

    new-array v1, v0, [Ljava/lang/String;

    .line 17
    iput-object v1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValues:[Ljava/lang/String;

    .line 18
    iput v0, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValueCount:I

    if-eqz p1, :cond_0

    .line 34
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->setValues([Ljava/lang/String;)V

    :cond_0
    return-void
.end method

.method private getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;
    .locals 2

    .line 95
    invoke-virtual {p1}, Lcom/github/mikephil/charting/data/Entry;->getX()F

    move-result v0

    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    move-result v0

    if-ltz v0, :cond_1

    .line 97
    iget v1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValueCount:I

    if-ge v0, v1, :cond_1

    invoke-virtual {p1}, Lcom/github/mikephil/charting/data/Entry;->getX()F

    move-result p1

    float-to-int p1, p1

    if-eq v0, p1, :cond_0

    goto :goto_0

    .line 100
    :cond_0
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValues:[Ljava/lang/String;

    aget-object p1, p1, v0

    return-object p1

    :cond_1
    :goto_0
    const-string p1, ""

    return-object p1
.end method


# virtual methods
.method public getBarLabel(Lcom/github/mikephil/charting/data/BarEntry;)Ljava/lang/String;
    .locals 0

    .line 61
    invoke-direct {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getBarStackedLabel(FLcom/github/mikephil/charting/data/BarEntry;)Ljava/lang/String;
    .locals 0

    .line 66
    invoke-direct {p0, p2}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getBubbleLabel(Lcom/github/mikephil/charting/data/BubbleEntry;)Ljava/lang/String;
    .locals 0

    .line 86
    invoke-direct {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getCandleLabel(Lcom/github/mikephil/charting/data/CandleEntry;)Ljava/lang/String;
    .locals 0

    .line 91
    invoke-direct {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getPieLabel(FLcom/github/mikephil/charting/data/PieEntry;)Ljava/lang/String;
    .locals 0

    .line 76
    invoke-direct {p0, p2}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getPointLabel(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;
    .locals 0

    .line 71
    invoke-direct {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getRadarLabel(Lcom/github/mikephil/charting/data/RadarEntry;)Ljava/lang/String;
    .locals 0

    .line 81
    invoke-direct {p0, p1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->getFormattedValue(Lcom/github/mikephil/charting/data/Entry;)Ljava/lang/String;

    move-result-object p1

    return-object p1
.end method

.method public getValues()[Ljava/lang/String;
    .locals 1

    .line 48
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValues:[Ljava/lang/String;

    return-object v0
.end method

.method public setValues([Ljava/lang/String;)V
    .locals 0

    if-nez p1, :cond_0

    const/4 p1, 0x0

    new-array p1, p1, [Ljava/lang/String;

    .line 55
    :cond_0
    iput-object p1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValues:[Ljava/lang/String;

    .line 56
    array-length p1, p1

    iput p1, p0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;->mValueCount:I

    return-void
.end method
