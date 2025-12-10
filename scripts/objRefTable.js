const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.TextBox,
		C3.Plugins.Text,
		C3.Plugins.Mouse,
		C3.Plugins.System.Cnds.IsGroupActive,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.TextBox.Acts.SetCSSStyle,
		C3.Plugins.Text.Acts.SetFontFace,
		C3.Plugins.Mouse.Cnds.OnObjectClicked,
		C3.Plugins.Sprite.Cnds.IsVisible,
		C3.Plugins.System.Cnds.Compare,
		C3.Plugins.Text.Exps.Text,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.TextBox.Exps.Text,
		C3.Plugins.System.Cnds.Else,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.TextBox.Acts.SetPos,
		C3.Plugins.TextBox.Acts.SetText,
		C3.Plugins.TextBox.Acts.SetEnabled,
		C3.Plugins.TextBox.Acts.SetVisible
	];
};
self.C3_JsPropNameTable = [
	{Sprite: 0},
	{NameInput: 0},
	{TextInput2: 0},
	{CategoryInput: 0},
	{PriceInput: 0},
	{Text: 0},
	{Addbtn: 0},
	{EditBtn: 0},
	{Mouse: 0},
	{Sprite2: 0},
	{TextInput: 0},
	{savebtn: 0},
	{css: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	NameInput: class extends self.ITextInputInstance {},
	TextInput2: class extends self.ITextInputInstance {},
	CategoryInput: class extends self.ITextInputInstance {},
	PriceInput: class extends self.ITextInputInstance {},
	Text: class extends self.ITextInstance {},
	Addbtn: class extends self.ISpriteInstance {},
	EditBtn: class extends self.ISpriteInstance {},
	Mouse: class extends self.IInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	TextInput: class extends self.ITextInputInstance {},
	savebtn: class extends self.ISpriteInstance {},
	css: class extends self.ITextInputInstance {}
}