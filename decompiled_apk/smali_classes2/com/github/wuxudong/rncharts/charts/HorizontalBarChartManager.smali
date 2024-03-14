.class public Lcom/github/wuxudong/rncharts/charts/HorizontalBarChartManager;
.super Lcom/github/wuxudong/rncharts/charts/BarChartManager;
.source "HorizontalBarChartManager.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 9
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/BarChartManager;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 9
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/HorizontalBarChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/BarChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/BarChart;
    .locals 1

    .line 18
    new-instance v0, Lcom/github/mikephil/charting/charts/HorizontalBarChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/HorizontalBarChart;-><init>(Landroid/content/Context;)V

    .line 19
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/HorizontalBarChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 20
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/HorizontalBarChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNHorizontalBarChart"

    return-object v0
.end method
