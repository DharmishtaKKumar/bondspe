.class final Lio/sentry/instrumentation/file/FileOutputStreamInitData;
.super Ljava/lang/Object;
.source "FileOutputStreamInitData.java"


# instance fields
.field final append:Z

.field final delegate:Ljava/io/FileOutputStream;

.field final file:Ljava/io/File;

.field final isSendDefaultPii:Z

.field final span:Lio/sentry/ISpan;


# direct methods
.method constructor <init>(Ljava/io/File;ZLio/sentry/ISpan;Ljava/io/FileOutputStream;Z)V
    .locals 0

    .line 22
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 23
    iput-object p1, p0, Lio/sentry/instrumentation/file/FileOutputStreamInitData;->file:Ljava/io/File;

    .line 24
    iput-boolean p2, p0, Lio/sentry/instrumentation/file/FileOutputStreamInitData;->append:Z

    .line 25
    iput-object p3, p0, Lio/sentry/instrumentation/file/FileOutputStreamInitData;->span:Lio/sentry/ISpan;

    .line 26
    iput-object p4, p0, Lio/sentry/instrumentation/file/FileOutputStreamInitData;->delegate:Ljava/io/FileOutputStream;

    .line 27
    iput-boolean p5, p0, Lio/sentry/instrumentation/file/FileOutputStreamInitData;->isSendDefaultPii:Z

    return-void
.end method
