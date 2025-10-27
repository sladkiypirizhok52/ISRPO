
const vscode = require('vscode');

function activate(context) {
  let disposable = vscode.commands.registerCommand(
      'quicknotes.createNote', async function() {
        const note = await vscode.window.showInputBox(
            {prompt: 'Введите текст заметки:'});
        if (note) {
          const newDoc = await vscode.workspace.openTextDocument(
              {content: note, language: 'markdown'});
          vscode.window.showTextDocument(newDoc);
        }
      });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
