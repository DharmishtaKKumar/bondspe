.class public Lcom/github/wuxudong/rncharts/data/RadarDataExtract;
.super Lcom/github/wuxudong/rncharts/data/DataExtract;
.source "RadarDataExtract.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/data/DataExtract<",
        "Lcom/github/mikephil/charting/data/RadarData;",
        "Lcom/github/mikephil/charting/data/RadarEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 19
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/data/DataExtract;-><init>()V

    return-void
.end method


# virtual methods
.method bridge synthetic createData()Lcom/github/mikephil/charting/data/ChartData;
    .locals 1

    .line 19
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/data/RadarDataExtract;->createData()Lcom/github/mikephil/charting/data/RadarData;

    move-result-object v0

    return-object v0
.end method

.method createData()Lcom/github/mikephil/charting/data/RadarData;
    .locals 1

    .line 23
    new-instance v0, Lcom/github/mikephil/charting/data/RadarData;

    invoke-direct {v0}, Lcom/github/mikephil/charting/data/RadarData;-><init>()V

    return-object v0
.end method

.method createDataSet(Ljava/util/ArrayList;Ljava/lang/String;)Lcom/github/mikephil/charting/interfaces/datasets/IDataSet;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Lcom/github/mikephil/charting/data/RadarEntry;",
            ">;",
            "Ljava/lang/String;",
            ")",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/RadarEntry;",
            ">;"
        }
    .end annotation

    .line 28
    new-instance v0, Lcom/github/mikephil/charting/data/RadarDataSet;

    invoke-direct {v0, p1, p2}, Lcom/github/mikephil/charting/data/RadarDataSet;-><init>(Ljava/util/List;Ljava/lang/String;)V

    return-object v0
.end method

.method bridge synthetic createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/Entry;
    .locals 0

    .line 19
    invoke-virtual {p0, p1, p2}, Lcom/github/wuxudong/rncharts/data/RadarDataExtract;->createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/RadarEntry;

    move-result-object p1

    return-object p1
.end method

.method createEntry(Lcom/facebook/react/bridge/ReadableArray;I)Lcom/github/mikephil/charting/data/RadarEntry;
    .locals 3

    .line 46
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v1

    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 47
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p1

    const-string p2, "value"

    .line 48
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p2, v0

    .line 49
    new-instance v0, Lcom/github/mikephil/charting/data/RadarEntry;

    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/ConversionUtil;->toMap(Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;

    move-result-object p1

    invoke-direct {v0, p2, p1}, Lcom/github/mikephil/charting/data/RadarEntry;-><init>(FLjava/lang/Object;)V

    goto :goto_0

    .line 50
    :cond_0
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    move-result-object v1

    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReadableType;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 51
    new-instance v0, Lcom/github/mikephil/charting/data/RadarEntry;

    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    move-result-wide p1

    double-to-float p1, p1

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/data/RadarEntry;-><init>(F)V

    :goto_0
    return-object v0

    .line 53
    :cond_1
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
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/github/mikephil/charting/charts/Chart;",
            "Lcom/github/mikephil/charting/interfaces/datasets/IDataSet<",
            "Lcom/github/mikephil/charting/data/RadarEntry;",
            ">;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            ")V"
        }
    .end annotation

    .line 33
    check-cast p2, Lcom/github/mikephil/charting/data/RadarDataSet;

    .line 35
    invoke-static {p1, p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/data/DataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 36
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonLineScatterCandleRadarConfig(Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 37
    invoke-static {p2, p3}, Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;->commonLineRadarConfig(Lcom/github/mikephil/charting/data/LineRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method
