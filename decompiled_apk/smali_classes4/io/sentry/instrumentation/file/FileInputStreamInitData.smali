.class final Lio/sentry/instrumentation/file/FileInputStreamInitData;
.super Ljava/lang/Object;
.source "FileInputStreamInitData.java"


# instance fields
.field final delegate:Ljava/io/FileInputStream;

.field final file:Ljava/io/File;

.field final isSendDefaultPii:Z

.field final span:Lio/sentry/ISpan;


# direct methods
.method constructor <init>(Ljava/io/File;Lio/sentry/ISpan;Ljava/io/FileInputStream;Z)V
    .locals 0

    .line 20
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 21
    iput-object p1, p0, Lio/sentry/instrumentation/file/FileInputStreamInitData;->file:Ljava/io/File;

    .line 22
    iput-object p2, p0, Lio/sentry/instrumentation/file/FileInputStreamInitData;->span:Lio/sentry/ISpan;

    .line 23
    iput-object p3, p0, Lio/sentry/instrumentation/file/FileInputStreamInitData;->delegate:Ljava/io/FileInputStream;

    .line 24
    iput-boolean p4, p0, Lio/sentry/instrumentation/file/FileInputStreamInitData;->isSendDefaultPii:Z

    return-void
.end method
