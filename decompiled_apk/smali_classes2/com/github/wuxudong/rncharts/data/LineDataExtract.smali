.class public Lcom/github/wuxudong/rncharts/data/LineDataExtract;
.super Lcom/github/wuxudong/rncharts/data/DataExtract;
.source "LineDataExtract.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/data/DataExtract<",
        "Lcom/github/mikephil/charting/data/LineData;",
        "Lcom/github/mikephil/charting/data/Entry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 24
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/data/DataExtract;-><init>()V

    return-void
.end method


# virtual methods
.method bridge synthetic createData()Lcom/github/mikephil/charting/data/ChartData;
    .locals 1

    .line 24
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/data/LineDataExtract;->createData()Lcom/github/mikephil/charting/data/LineData;

    move-result-object v0

    return-object v0
.end method

.method createData()Lcom/github/mikephil/charting/data/LineData;
    .locals 1

    .line 27
    new-instance v0, Lcom/github/mikephil/charting/data/LineData;

    invoke-direct {v0}, Lcom/github/mikephil/charting/data/LineData;-><init>()V

    return-object v0
.end method

.method createDataSet(Ljava/util/ArrayList;Ljava/lang/String;)Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Lcom/github/mikephil/charting/data/Entry;",
            ">;",
            "Ljava/lang/String;",
            ")",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/Entry;",
            ">;"
        }
    .end annotation

    .line 33
    new-instance v0, Lcom/github/mikephil/charting/data/LineDataSet;

    invoke-direct {v0, p1, p2}, Lcom/github/mikephil/charting/data/LineDataSet;-><init>(Ljava/util/List;Ljava/lang/String;)V

    return-object v0
.end method

.method createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/Entry;
    .locals 7

    int-to-float v0, p2

    .line 104
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v2

    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_2

    .line 105
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p1

    const-string p2, "x"

    .line 106
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 107
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    :cond_0
    const-string p2, "icon"

    .line 110
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    move-result v1

    const-string v2, "y"

    if-eqz v1, :cond_1

    .line 111
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    const-string v1, "bundle"

    .line 112
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v1

    const-string v3, "width"

    .line 113
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v3

    const-string v4, "height"

    .line 114
    invoke-interface {p2, v4}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p2

    .line 115
    new-instance v4, Lcom/github/mikephil/charting/data/Entry;

    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v5

    double-to-float p1, v5

    const-string v2, "uri"

    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-static {v1, v3, p2}, Lcom/github/wuxudong/rncharts/utils/DrawableUtils;->drawableFromUrl(Ljava/lang/String;II)Landroid/graphics/drawable/Drawable;

    move-result-object p2

    invoke-direct {v4, v0, p1, p2}, Lcom/github/mikephil/charting/data/Entry;-><init>(FFLandroid/graphics/drawable/Drawable;)V

    goto :goto_0

    .line 118
    :cond_1
    new-instance v4, Lcom/github/mikephil/charting/data/Entry;

    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v1

    double-to-float p2, v1

    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/ConversionUtil;->toMap(Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;

    move-result-object p1

    invoke-direct {v4, v0, p2, p1}, Lcom/github/mikephil/charting/data/Entry;-><init>(FFLjava/lang/Object;)V

    goto :goto_0

    .line 120
    :cond_2
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v2

    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_3

    .line 121
    new-instance v4, Lcom/github/mikephil/charting/data/Entry;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide p1

    double-to-float p1, p1

    invoke-direct {v4, v0, p1}, Lcom/github/mikephil/charting/data/Entry;-><init>(FF)V

    :goto_0
    return-object v4

    .line 123
    :cond_3
    new-instance v0, Ljava/lang/IllegalArgumentException;

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v2, "Unexpected entry type: "

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object p1

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-direct {v0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method dataSetConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/github/mikephil/charting/charts/Chart;",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/Entry;",
            ">;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            ")V"
        }
    .end annotation

    .line 38
    check-cast p2, Lcom/github/mikephil/charting/data/LineDataSet;

    .line 40
    invoke-static {p1, p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/data/DataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 41
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonBarLineScatterCandleBubbleConfig(Lcom/github/mikephil/charting/data/BarLineScatterCandleBubbleDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 42
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonLineScatterCandleRadarConfig(Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 43
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonLineRadarConfig(Lcom/github/mikephil/charting/data/LineRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 46
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "circleRadius"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_0

    .line 47
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p1, v0

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setCircleRadius(F)V

    .line 49
    :cond_0
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "drawCircles"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_1

    .line 50
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setDrawCircles(Z)V

    .line 52
    :cond_1
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "mode"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_2

    .line 53
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Lcom/github/mikephil/charting/data/LineDataSet$Mode;->valueOf(Ljava/lang/String;)Lcom/github/mikephil/charting/data/LineDataSet$Mode;

    move-result-object p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setMode(Lcom/github/mikephil/charting/data/LineDataSet$Mode;)V

    .line 55
    :cond_2
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "drawCubicIntensity"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_3

    .line 56
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p1, v0

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setCubicIntensity(F)V

    .line 58
    :cond_3
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "circleColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_4

    .line 59
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setCircleColor(I)V

    .line 61
    :cond_4
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Array:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "circleColors"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_5

    .line 62
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object p1

    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToIntArray(Lcom/facebook/react/bridge/ReadableArray;)[I

    move-result-object p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setCircleColors([I)V

    .line 64
    :cond_5
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "circleHoleColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_6

    .line 65
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setCircleHoleColor(I)V

    .line 67
    :cond_6
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "drawCircleHole"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_7

    .line 68
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setDrawCircleHole(Z)V

    .line 70
    :cond_7
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "dashedLine"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    const/4 v1, 0x0

    if-eqz p1, :cond_b

    .line 71
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p1

    .line 76
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "lineLength"

    invoke-static {p1, v0, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_8

    .line 77
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    double-to-float v0, v2

    goto :goto_0

    :cond_8
    move v0, v1

    .line 79
    :goto_0
    sget-object v2, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v3, "spaceLength"

    invoke-static {p1, v2, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_9

    .line 80
    invoke-interface {p1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    double-to-float v2, v2

    goto :goto_1

    :cond_9
    move v2, v1

    .line 82
    :goto_1
    sget-object v3, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v4, "phase"

    invoke-static {p1, v3, v4}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v3

    if-eqz v3, :cond_a

    .line 83
    invoke-interface {p1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v3

    double-to-float p1, v3

    goto :goto_2

    :cond_a
    move p1, v1

    .line 86
    :goto_2
    invoke-virtual {p2, v0, v2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->enableDashedLine(FFF)V

    .line 88
    :cond_b
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "fillFormatter"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_d

    .line 89
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p1

    .line 92
    sget-object p3, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "min"

    invoke-static {p1, p3, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p3

    if-eqz p3, :cond_c

    .line 93
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v1, v0

    .line 95
    :cond_c
    new-instance p1, Lcom/github/wuxudong/rncharts/charts/ConfigurableMinimumLinePositionFillFormatter;

    invoke-direct {p1, v1}, Lcom/github/wuxudong/rncharts/charts/ConfigurableMinimumLinePositionFillFormatter;-><init>(F)V

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/LineDataSet;->setFillFormatter(Lcom/github/mikephil/charting/formatter/IFillFormatter;)V

    :cond_d
    return-void
.end method
