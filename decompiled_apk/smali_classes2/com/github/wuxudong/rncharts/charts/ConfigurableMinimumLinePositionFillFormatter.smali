.class public Lcom/github/wuxudong/rncharts/charts/ConfigurableMinimumLinePositionFillFormatter;
.super Ljava/lang/Object;
.source "ConfigurableMinimumLinePositionFillFormatter.java"

# interfaces
.implements Lcom/github/mikephil/charting/formatter/IFillFormatter;


# instance fields
.field private final min:F


# direct methods
.method public constructor <init>(F)V
    .locals 0

    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    iput p1, p0, Lcom/github/wuxudong/rncharts/charts/ConfigurableMinimumLinePositionFillFormatter;->min:F

    return-void
.end method


# virtual methods
.method public getFillLinePosition(Lcom/github/mikephil/charting/interfaces/datasets/ILineDataSet;Lcom/github/mikephil/charting/interfaces/dataprovider/LineDataProvider;)F
    .locals 0

    .line 17
    iget p1, p0, Lcom/github/wuxudong/rncharts/charts/ConfigurableMinimumLinePositionFillFormatter;->min:F

    return p1
.end method
