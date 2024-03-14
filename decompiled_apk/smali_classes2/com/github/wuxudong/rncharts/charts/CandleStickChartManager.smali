.class public Lcom/github/wuxudong/rncharts/charts/CandleStickChartManager;
.super Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;
.source "CandleStickChartManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager<",
        "Lcom/github/mikephil/charting/charts/CandleStickChart;",
        "Lcom/github/mikephil/charting/data/CandleEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 11
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 11
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/CandleStickChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/CandleStickChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/CandleStickChart;
    .locals 1

    .line 20
    new-instance v0, Lcom/github/mikephil/charting/charts/CandleStickChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/CandleStickChart;-><init>(Landroid/content/Context;)V

    .line 21
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/CandleStickChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 22
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/CandleStickChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;
    .locals 1

    .line 29
    new-instance v0, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/CandleDataExtract;-><init>()V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNCandleStickChart"

    return-object v0
.end method
