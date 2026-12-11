# かんたんTODOアプリ — GitHub Issue 課題用プロジェクト

授業用のシンプルなWebアプリです。HTML / CSS / JavaScript だけで動きます。
サーバーもビルドも不要で、`index.html` をブラウザで開くだけで使えます。

## アプリの今の機能

- タスクの追加
- チェックで完了 / 未完了の切り替え
- タスクの削除
- 件数の表示（タスク：○件 ／ 完了：○件）

**まだない機能（＝ Issue の課題）:** 期限日、フィルタ、保存、編集、検索

## ファイル構成

```
.
├── index.html          # 画面（フォームと一覧）
├── style.css           # 見た目
├── app.js              # 動き（追加・チェック・削除だけ）
├── issues/             # Issue 1〜5 の原稿（GitHub に貼る用）
│   ├── issue-01-due-date.md
│   ├── issue-02-filter.md
│   ├── issue-03-localstorage.md
│   ├── issue-04-edit.md
│   └── issue-05-search-overdue.md
├── .github/
    └── ISSUE_TEMPLATE/
        └── improvement.md   # あとから Issue を追加するときのテンプレート

