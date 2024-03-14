.class public Lcom/github/wuxudong/rncharts/data/BarDataExtract;
.super Lcom/github/wuxudong/rncharts/data/DataExtract;
.source "BarDataExtract.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/data/DataExtract<",
        "Lcom/github/mikephil/charting/data/BarData;",
        "Lcom/github/mikephil/charting/data/BarEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 20
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/data/DataExtract;-><init>()V

    return-void
.end method


# virtual methods
.method createData()Lcom/github/mikephil/charting/data/BarData;
    .locals 1

    .line 23
    new-instance v0, Lcom/github/mikephil/charting/data/BarData;

    invoke-direct {v0}, Lcom/github/mikephil/charting/data/BarData;-><init>()V

    return-object v0
.end method

.method bridge synthetic createData()Lcom/github/mikephil/charting/data/ChartData;
    .locals 1

    .line 20
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/data/BarDataExtract;->createData()Lcom/github/mikephil/charting/data/BarData;

    move-result-object v0

    return-object v0
.end method

.method createDataSet(Ljava/util/ArrayList;Ljava/lang/String;)Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Lcom/github/mikephil/charting/data/BarEntry;",
            ">;",
            "Ljava/lang/String;",
            ")",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/BarEntry;",
            ">;"
        }
    .end annotation

    .line 28
    new-instance v0, Lcom/github/mikephil/charting/data/BarDataSet;

    invoke-direct {v0, p1, p2}, Lcom/github/mikephil/charting/data/BarDataSet;-><init>(Ljava/util/List;Ljava/lang/String;)V

    return-object v0
.end method

.method createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/BarEntry;
    .locals 6

    int-to-float v0, p2

    .line 36
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v2

    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v1

    const-string v2, "Unexpected entry type: "

    if-eqz v1, :cond_3

    .line 37
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v1

    const-string v3, "x"

    .line 39
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_0

    .line 40
    invoke-interface {v1, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v3

    double-to-float v0, v3

    .line 43
    :cond_0
    sget-object v3, Lcom/facebook/react/bridge/ReadableType;->Array:Lcom/facebook/react/bridge/ReadableType;

    const-string v4, "y"

    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v5

    invoke-virtual {v3, v5}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_1

    .line 44
    new-instance p1, Lcom/github/mikephil/charting/data/BarEntry;

    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object p2

    invoke-static {p2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToFloatArray(Lcom/facebook/react/bridge/ReadableArray;)[F

    move-result-object p2

    invoke-direct {p1, v0, p2}, Lcom/github/mikephil/charting/data/BarEntry;-><init>(F[F)V

    goto :goto_0

    .line 45
    :cond_1
    sget-object v3, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v5

    invoke-virtual {v3, v5}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_2

    .line 46
    new-instance p1, Lcom/github/mikephil/charting/data/BarEntry;

    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    double-to-float p2, v2

    invoke-direct {p1, v0, p2}, Lcom/github/mikephil/charting/data/BarEntry;-><init>(FF)V

    .line 51
    :goto_0
    invoke-static {v1}, Lcom/github/wuxudong/rncharts/utils/ConversionUtil;->toMap(Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;

    move-result-object p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/data/BarEntry;->setData(Ljava/lang/Object;)V

    goto :goto_2

    .line 48
    :cond_2
    new-instance v0, Ljava/lang/IllegalArgumentException;

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object p1

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-direct {v0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v0

    .line 53
    :cond_3
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Array:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v3

    invoke-virtual {v1, v3}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_4

    .line 54
    new-instance v1, Lcom/github/mikephil/charting/data/BarEntry;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getArray(I)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object p1

    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToFloatArray(Lcom/facebook/react/bridge/ReadableArray;)[F

    move-result-object p1

    invoke-direct {v1, v0, p1}, Lcom/github/mikephil/charting/data/BarEntry;-><init>(F[F)V

    :goto_1
    move-object p1, v1

    goto :goto_2

    .line 55
    :cond_4
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v3

    invoke-virtual {v1, v3}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_5

    .line 56
    new-instance v1, Lcom/github/mikephil/charting/data/BarEntry;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide p1

    double-to-float p1, p1

    invoke-direct {v1, v0, p1}, Lcom/github/mikephil/charting/data/BarEntry;-><init>(FF)V

    goto :goto_1

    :goto_2
    return-object p1

    .line 58
    :cond_5
    new-instance v0, Ljava/lang/IllegalArgumentException;

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object p1

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-direct {v0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method bridge synthetic createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/Entry;
    .locals 0

    .line 20
    invoke-virtual {p0, p1, p2}, Lcom/github/wuxudong/rncharts/data/BarDataExtract;->createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/BarEntry;

    move-result-object p1

    return-object p1
.end method

.method dataConfig(Lcom/github/mikephil/charting/data/BarData;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 4

    .line 84
    invoke-super {p0, p1, p2}, Lcom/github/wuxudong/rncharts/data/DataExtract;->dataConfig(Lcom/github/mikephil/charting/data/ChartData;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 86
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "barWidth"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 87
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/BarData;->setBarWidth(F)V

    .line 90
    :cond_0
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "group"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 91
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    .line 92
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "fromX"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "groupSpace"

    .line 93
    invoke-static {p2, v0, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v3, "barSpace"

    .line 94
    invoke-static {p2, v0, v3}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 96
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    .line 97
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v1

    double-to-float v1, v1

    .line 98
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    double-to-float p2, v2

    .line 100
    invoke-virtual {p1, v0, v1, p2}, Lcom/github/mikephil/charting/data/BarData;->groupBars(FFF)V

    :cond_1
    return-void
.end method

.method bridge synthetic dataConfig(Lcom/github/mikephil/charting/data/ChartData;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 20
    check-cast p1, Lcom/github/mikephil/charting/data/BarData;

    invoke-virtual {p0, p1, p2}, Lcom/github/wuxudong/rncharts/data/BarDataExtract;->dataConfig(Lcom/github/mikephil/charting/data/BarData;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method dataSetConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/github/mikephil/charting/charts/Chart;",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/BarEntry;",
            ">;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            ")V"
        }
    .end annotation

    .line 66
    check-cast p2, Lcom/github/mikephil/charting/data/BarDataSet;

    .line 68
    invoke-static {p1, p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/data/DataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 69
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonBarLineScatterCandleBubbleConfig(Lcom/github/mikephil/charting/data/BarLineScatterCandleBubbleDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 71
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "barShadowColor"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_0

    .line 72
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/BarDataSet;->setBarShadowColor(I)V

    .line 74
    :cond_0
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "highlightAlpha"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_1

    .line 75
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/BarDataSet;->setHighLightAlpha(I)V

    .line 77
    :cond_1
    sget-object p1, Lcom/facebook/react/bridge/ReadableType;->Array:Lcom/facebook/react/bridge/ReadableType;

    const-string v0, "stackLabels"

    invoke-static {p3, p1, v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result p1

    if-eqz p1, :cond_2

    .line 78
    invoke-interface {p3, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object p1

    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToStringArray(Lcom/facebook/react/bridge/ReadableArray;)[Ljava/lang/String;

    move-result-object p1

    invoke-virtual {p2, p1}, Lcom/github/mikephil/charting/data/BarDataSet;->setStackLabels([Ljava/lang/String;)V

    :cond_2
    return-void
.end method
