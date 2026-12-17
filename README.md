# IgxInputGroup コントロールの利用

IgxInputGroup コントロールを使って、ラベル付きのテキスト入力欄を表示するサンプルです。
`igx-input-group` タグの中に `igxLabel` を付けた `label` と、`igxInput` を付けた `input` を置くと、フローティングラベル付きの入力欄になります。
入力欄は `ngModel` で TypeScript 側の値に双方向バインドしています。

詳しい解説は、KB 記事「[IgxInputGroup コントロールの利用](https://kb.jp.infragistics.com/?p=1062)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-input-group` の中に `igxLabel` と `igxInput` を置き、姓と名の入力欄を 2 つ配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): `IgxInputGroupComponent`、`IgxLabelDirective`、`IgxInputDirective` と `FormsModule` を import し、初期値を `signal` で持っています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
