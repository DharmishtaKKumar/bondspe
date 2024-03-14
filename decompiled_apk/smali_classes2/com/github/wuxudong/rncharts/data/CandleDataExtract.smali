.class public Lcom/github/wuxudong/rncharts/data/CandleDataExtract;
.super Lcom/github/wuxudong/rncharts/data/DataExtract;
.source "CandleDataExtract.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/data/DataExtract<",
        "Lcom/github/mikephil/charting/data/CandleData;",
        "Lcom/github/mikephil/charting/data/CandleEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 23
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/data/DataExtract;-><init>()V

    return-void
.end method


# virtual methods
.method createData()Lcom/github/mikephil/charting/data/CandleData;
    .locals 1

    .line 26
    new-instance v0, Lcom/github/mikephil/charting/data/CandleData;

    invoke-direct {v0}, Lcom/github/mikephil/charting/data/CandleData;-><init>()V

    return-object v0
.end method

.method bridge synthetic createData()Lcom/github/mikephil/charting/data/ChartData;
    .locals 1

    .line 23
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;->createData()Lcom/github/mikephil/charting/data/CandleData;

    move-result-object v0

    return-object v0
.end method

.method createDataSet(Ljava/util/ArrayList;Ljava/lang/String;)Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Lcom/github/mikephil/charting/data/CandleEntry;",
            ">;",
            "Ljava/lang/String;",
            ")",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/CandleEntry;",
            ">;"
        }
    .end annotation

    .line 31
    new-instance v0, Lcom/github/mikephil/charting/data/CandleDataSet;

    invoke-direct {v0, p1, p2}, Lcom/github/mikephil/charting/data/CandleDataSet;-><init>(Ljava/util/List;Ljava/lang/String;)V

    return-object v0
.end method

.method createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/CandleEntry;
    .locals 9

    .line 74
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v1

    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 78
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p1

    int-to-float p2, p2

    const-string v0, "x"

    .line 81
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 82
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p2, v0

    :cond_0
    move v1, p2

    .line 85
    sget-object p2, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "shadowH"

    .line 86
    invoke-static {p1, p2, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p2

    if-eqz p2, :cond_1

    sget-object p2, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "shadowL"

    .line 87
    invoke-static {p1, p2, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p2

    if-eqz p2, :cond_1

    sget-object p2, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v3, "open"

    .line 88
    invoke-static {p1, p2, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p2

    if-eqz p2, :cond_1

    sget-object p2, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v4, "close"

    .line 89
    invoke-static {p1, p2, v4}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p2

    if-eqz p2, :cond_1

    .line 93
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v5

    double-to-float p2, v5

    .line 94
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v5

    double-to-float v5, v5

    .line 95
    invoke-interface {p1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    double-to-float v6, v2

    .line 96
    invoke-interface {p1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    double-to-float v7, v2

    .line 98
    new-instance v8, Lcom/github/mikephil/charting/data/CandleEntry;

    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/ConversionUtil;->toMap(Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;

    move-result-object p1

    move-object v0, v8

    move v2, p2

    move v3, v5

    move v4, v6

    move v5, v7

    move-object v6, p1

    invoke-direct/range {v0 .. v6}, Lcom/github/mikephil/charting/data/CandleEntry;-><init>(FFFFFLjava/lang/Object;)V

    return-object v8

    .line 90
    :cond_1
    new-instance p1, Ljava/lang/IllegalArgumentException;

    const-string p2, "CandleStick data must contain: shadowH, shadowL, open and close values"

    invoke-direct {p1, p2}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw p1

    .line 75
    :cond_2
    new-instance p1, Ljava/lang/IllegalArgumentException;

    invoke-direct {p1}, Ljava/lang/IllegalArgumentException;-><init>()V

    throw p1
.end method

.method bridge synthetic createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/Entry;
    .locals 0

    .line 23
    invoke-virtual {p0, p1, p2}, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;->createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/CandleEntry;

    move-result-object p1

    return-object p1
.end method

.method dataSetConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/github/mikephil/charting/charts/Chart;",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/CandleEntry;",
            ">;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            ")V"
        }
    .end annotation

    .line 36
    check-cast p2, Lcom/github/mikephil/charting/data/CandleDataSet;

    .line 38
    invoke-static {p1, p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/data/DataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 39
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonBarLineScatterCandleBubbleConfig(Lcom/github/mikephil/charting/data/BarLineScatterCandleBubbleDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 40
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonLineScatterCandleRadarConfig(Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 43
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "barSpace"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_0

    .line 44
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p1, v0

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setBarSpace(F)V

    .line 46
    :cond_0
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "shadowWidth"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_1

    .line 47
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p1, v0

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setShadowWidth(F)V

    .line 49
    :cond_1
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "shadowColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_2

    .line 50
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setShadowColor(I)V

    .line 52
    :cond_2
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "shadowColorSameAsCandle"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_3

    .line 53
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setShadowColorSameAsCandle(Z)V

    .line 55
    :cond_3
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "neutralColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_4

    .line 56
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setNeutralColor(I)V

    .line 58
    :cond_4
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "decreasingColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_5

    .line 59
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setDecreasingColor(I)V

    .line 61
    :cond_5
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "decreasingPaintStyle"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_6

    .line 62
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    sget-object v0, Ljava/util/Locale;->ENGLISH:Ljava/util/Locale;

    invoke-virtual {p1, v0}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Landroid/graphics/Paint$Style;->valueOf(Ljava/lang/String;)Landroid/graphics/Paint$Style;

    move-result-object p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setDecreasingPaintStyle(Landroid/graphics/Paint$Style;)V

    .line 64
    :cond_6
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "increasingColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_7

    .line 65
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setIncreasingColor(I)V

    .line 67
    :cond_7
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "increasingPaintStyle"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_8

    .line 68
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    sget-object p3, Ljava/util/Locale;->ENGLISH:Ljava/util/Locale;

    invoke-virtual {p1, p3}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Landroid/graphics/Paint$Style;->valueOf(Ljava/lang/String;)Landroid/graphics/Paint$Style;

    move-result-object p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/CandleDataSet;->setIncreasingPaintStyle(Landroid/graphics/Paint$Style;)V

    :cond_8
    return-void
.end method
