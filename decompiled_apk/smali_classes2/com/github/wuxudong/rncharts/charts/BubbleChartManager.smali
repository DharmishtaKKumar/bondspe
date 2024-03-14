.class public Lcom/github/wuxudong/rncharts/charts/BubbleChartManager;
.super Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;
.source "BubbleChartManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager<",
        "Lcom/github/mikephil/charting/charts/BubbleChart;",
        "Lcom/github/mikephil/charting/data/BubbleEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 12
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 12
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/BubbleChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/BubbleChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/BubbleChart;
    .locals 1

    .line 21
    new-instance v0, Lcom/github/mikephil/charting/charts/BubbleChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/BubbleChart;-><init>(Landroid/content/Context;)V

    .line 22
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/BubbleChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 23
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/BubbleChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;
    .locals 1

    .line 30
    new-instance v0, Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/BubbleDataExtract;-><init>()V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNBubbleChart"

    return-object v0
.end method
