.class public Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;
.super Lcom/github/wuxudong/rncharts/data/DataExtract;
.source "CombinedDataExtract.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/data/DataExtract<",
        "Lcom/github/mikephil/charting/data/CombinedData;",
        "Lcom/github/mikephil/charting/data/Entry;",
        ">;"
    }
.end annotation


# instance fields
.field private barDataExtract:Lcom/github/wuxudong/rncharts/data/BarDataExtract;

.field private bubbleDataExtract:Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;

.field private candleDataExtract:Lcom/github/wuxudong/rncharts/data/CandleDataExtract;

.field private lineDataExtract:Lcom/github/wuxudong/rncharts/data/LineDataExtract;

.field private scatterDataExtract:Lcom/github/wuxudong/rncharts/data/ScatterDataExtract;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 17
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/data/DataExtract;-><init>()V

    .line 18
    new-instance v0, Lcom/github/wuxudong/rncharts/data/LineDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/LineDataExtract;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->lineDataExtract:Lcom/github/wuxudong/rncharts/data/LineDataExtract;

    .line 19
    new-instance v0, Lcom/github/wuxudong/rncharts/data/BarDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/BarDataExtract;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->barDataExtract:Lcom/github/wuxudong/rncharts/data/BarDataExtract;

    .line 20
    new-instance v0, Lcom/github/wuxudong/rncharts/data/ScatterDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/ScatterDataExtract;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->scatterDataExtract:Lcom/github/wuxudong/rncharts/data/ScatterDataExtract;

    .line 21
    new-instance v0, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->candleDataExtract:Lcom/github/wuxudong/rncharts/data/CandleDataExtract;

    .line 22
    new-instance v0, Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;-><init>()V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->bubbleDataExtract:Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;

    return-void
.end method


# virtual methods
.method bridge synthetic createData()Lcom/github/mikephil/charting/data/ChartData;
    .locals 1

    .line 17
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->createData()Lcom/github/mikephil/charting/data/CombinedData;

    move-result-object v0

    return-object v0
.end method

.method createData()Lcom/github/mikephil/charting/data/CombinedData;
    .locals 1

    .line 53
    new-instance v0, Ljava/lang/UnsupportedOperationException;

    invoke-direct {v0}, Ljava/lang/UnsupportedOperationException;-><init>()V

    throw v0
.end method

.method createDataSet(Ljava/util/ArrayList;Ljava/lang/String;)Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;
    .locals 0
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

    .line 58
    new-instance p1, Ljava/lang/UnsupportedOperationException;

    invoke-direct {p1}, Ljava/lang/UnsupportedOperationException;-><init>()V

    throw p1
.end method

.method createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/Entry;
    .locals 0

    .line 68
    new-instance p1, Ljava/lang/UnsupportedOperationException;

    invoke-direct {p1}, Ljava/lang/UnsupportedOperationException;-><init>()V

    throw p1
.end method

.method dataSetConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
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

    .line 63
    new-instance p1, Ljava/lang/UnsupportedOperationException;

    invoke-direct {p1}, Ljava/lang/UnsupportedOperationException;-><init>()V

    throw p1
.end method

.method public bridge synthetic extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;
    .locals 0

    .line 17
    invoke-virtual {p0, p1, p2}, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/CombinedData;

    move-result-object p1

    return-object p1
.end method

.method public extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/CombinedData;
    .locals 3

    .line 26
    new-instance v0, Lcom/github/mikephil/charting/data/CombinedData;

    invoke-direct {v0}, Lcom/github/mikephil/charting/data/CombinedData;-><init>()V

    .line 28
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "lineData"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 29
    iget-object v1, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->lineDataExtract:Lcom/github/wuxudong/rncharts/data/LineDataExtract;

    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v2

    invoke-virtual {v1, p1, v2}, Lcom/github/wuxudong/rncharts/data/LineDataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;

    move-result-object v1

    check-cast v1, Lcom/github/mikephil/charting/data/LineData;

    invoke-virtual {v0, v1}, Lcom/github/mikephil/charting/data/CombinedData;->setData(Lcom/github/mikephil/charting/data/LineData;)V

    .line 32
    :cond_0
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "barData"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_1

    .line 33
    iget-object v1, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->barDataExtract:Lcom/github/wuxudong/rncharts/data/BarDataExtract;

    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v2

    invoke-virtual {v1, p1, v2}, Lcom/github/wuxudong/rncharts/data/BarDataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;

    move-result-object v1

    check-cast v1, Lcom/github/mikephil/charting/data/BarData;

    invoke-virtual {v0, v1}, Lcom/github/mikephil/charting/data/CombinedData;->setData(Lcom/github/mikephil/charting/data/BarData;)V

    .line 36
    :cond_1
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "scatterData"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_2

    .line 37
    iget-object v1, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->scatterDataExtract:Lcom/github/wuxudong/rncharts/data/ScatterDataExtract;

    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v2

    invoke-virtual {v1, p1, v2}, Lcom/github/wuxudong/rncharts/data/ScatterDataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;

    move-result-object v1

    check-cast v1, Lcom/github/mikephil/charting/data/ScatterData;

    invoke-virtual {v0, v1}, Lcom/github/mikephil/charting/data/CombinedData;->setData(Lcom/github/mikephil/charting/data/ScatterData;)V

    .line 40
    :cond_2
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "candleData"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_3

    .line 41
    iget-object v1, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->candleDataExtract:Lcom/github/wuxudong/rncharts/data/CandleDataExtract;

    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v2

    invoke-virtual {v1, p1, v2}, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;

    move-result-object v1

    check-cast v1, Lcom/github/mikephil/charting/data/CandleData;

    invoke-virtual {v0, v1}, Lcom/github/mikephil/charting/data/CombinedData;->setData(Lcom/github/mikephil/charting/data/CandleData;)V

    .line 44
    :cond_3
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v2, "bubbleData"

    invoke-static {p2, v1, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_4

    .line 45
    iget-object v1, p0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;->bubbleDataExtract:Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;

    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    invoke-virtual {v1, p1, p2}, Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;->extract(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Lcom/github/mikephil/charting/data/ChartData;

    move-result-object p1

    check-cast p1, Lcom/github/mikephil/charting/data/BubbleData;

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/data/CombinedData;->setData(Lcom/github/mikephil/charting/data/BubbleData;)V

    :cond_4
    return-object v0
.end method
