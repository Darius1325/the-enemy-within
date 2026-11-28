// $PluginCompiler TEW_Combat.js 1

// $StartCompilation

function Window_BattleMessage() {
    this.initialize.apply(this, arguments);
}

Window_BattleMessage.Y_POS = 516;
Window_BattleMessage.TEXT_WIDTH = 580;
Window_BattleMessage.HORZ_BG_PADDING = 30;
Window_BattleMessage.VERT_BG_PADDING = 20;

export default Window_BattleMessage.prototype = Object.create(Window_Message.prototype);
Window_BattleMessage.prototype.constructor = Window_BattleMessage;

Window_BattleMessage.prototype.initialize = function() {
    var width = this.windowWidth();
    var height = this.windowHeight();
    var x = (Graphics.boxWidth - width) / 2;
    Window_Base.prototype.initialize.call(this, x, Window_BattleMessage.Y_POS, width, height);
    this.openness = 0;
    this.createSubWindows();
    this.initMembers();
};

Window_BattleMessage.prototype.updateBackground = function() {
};

Window_BattleMessage.prototype.horizontalBorderPadding = () => Window_BattleMessage.HORZ_BG_PADDING;
Window_BattleMessage.prototype.verticalBorderPadding = () => Window_BattleMessage.VERT_BG_PADDING;
