.class Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;
.super Ljava/lang/Object;
.source "TimePickerModule.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/reactcommunity/rndatetimepicker/TimePickerModule;->open(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/reactcommunity/rndatetimepicker/TimePickerModule;

.field final synthetic val$fragmentManager:Landroidx/fragment/app/FragmentManager;

.field final synthetic val$options:Lcom/facebook/react/bridge/ReadableMap;

.field final synthetic val$promise:Lcom/facebook/react/bridge/Promise;


# direct methods
.method constructor <init>(Lcom/reactcommunity/rndatetimepicker/TimePickerModule;Landroidx/fragment/app/FragmentManager;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 108
    iput-object p1, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->this$0:Lcom/reactcommunity/rndatetimepicker/TimePickerModule;

    iput-object p2, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$fragmentManager:Landroidx/fragment/app/FragmentManager;

    iput-object p3, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$options:Lcom/facebook/react/bridge/ReadableMap;

    iput-object p4, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 5

    .line 111
    iget-object v0, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$fragmentManager:Landroidx/fragment/app/FragmentManager;

    const-string v1, "RNTimePicker"

    .line 112
    invoke-virtual {v0, v1}, Landroidx/fragment/app/FragmentManager;->findFragmentByTag(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    move-result-object v0

    check-cast v0, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;

    if-eqz v0, :cond_0

    .line 115
    iget-object v1, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->this$0:Lcom/reactcommunity/rndatetimepicker/TimePickerModule;

    iget-object v2, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$options:Lcom/facebook/react/bridge/ReadableMap;

    invoke-static {v1, v2}, Lcom/reactcommunity/rndatetimepicker/TimePickerModule;->access$300(Lcom/reactcommunity/rndatetimepicker/TimePickerModule;Lcom/facebook/react/bridge/ReadableMap;)Landroid/os/Bundle;

    move-result-object v1

    invoke-virtual {v0, v1}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;->update(Landroid/os/Bundle;)V

    return-void

    .line 119
    :cond_0
    new-instance v0, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;

    invoke-direct {v0}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;-><init>()V

    .line 121
    iget-object v2, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->this$0:Lcom/reactcommunity/rndatetimepicker/TimePickerModule;

    iget-object v3, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$options:Lcom/facebook/react/bridge/ReadableMap;

    invoke-static {v2, v3}, Lcom/reactcommunity/rndatetimepicker/TimePickerModule;->access$300(Lcom/reactcommunity/rndatetimepicker/TimePickerModule;Lcom/facebook/react/bridge/ReadableMap;)Landroid/os/Bundle;

    move-result-object v2

    invoke-virtual {v0, v2}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;->setArguments(Landroid/os/Bundle;)V

    .line 123
    new-instance v2, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$TimePickerDialogListener;

    iget-object v3, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->this$0:Lcom/reactcommunity/rndatetimepicker/TimePickerModule;

    iget-object v4, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$promise:Lcom/facebook/react/bridge/Promise;

    invoke-direct {v2, v3, v4}, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$TimePickerDialogListener;-><init>(Lcom/reactcommunity/rndatetimepicker/TimePickerModule;Lcom/facebook/react/bridge/Promise;)V

    .line 124
    invoke-virtual {v0, v2}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;->setOnDismissListener(Landroid/content/DialogInterface$OnDismissListener;)V

    .line 125
    invoke-virtual {v0, v2}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;->setOnTimeSetListener(Landroid/app/TimePickerDialog$OnTimeSetListener;)V

    .line 126
    invoke-virtual {v0, v2}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;->setOnNeutralButtonActionListener(Landroid/content/DialogInterface$OnClickListener;)V

    .line 127
    iget-object v2, p0, Lcom/reactcommunity/rndatetimepicker/TimePickerModule$1;->val$fragmentManager:Landroidx/fragment/app/FragmentManager;

    invoke-virtual {v0, v2, v1}, Lcom/reactcommunity/rndatetimepicker/RNTimePickerDialogFragment;->show(Landroidx/fragment/app/FragmentManager;Ljava/lang/String;)V

    return-void
.end method
