import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "folderAsRoot.openAsRoot",
      async (clicked?: vscode.Uri, selected?: vscode.Uri[]) => {
        const target = pickTarget(clicked, selected);
        if (!target) {
          vscode.window.showWarningMessage(
            "Folder As Root: no folder selected in the Explorer."
          );
          return;
        }

        try {
          const stat = await vscode.workspace.fs.stat(target);
          if (!(stat.type & vscode.FileType.Directory)) {
            vscode.window.showWarningMessage(
              "Folder As Root: selected item is not a folder."
            );
            return;
          }
        } catch {
          vscode.window.showErrorMessage(
            `Folder As Root: cannot access ${target.fsPath}`
          );
          return;
        }

        await vscode.commands.executeCommand("vscode.openFolder", target, {
          forceReuseWindow: true,
        });
      }
    )
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("folderAsRoot.openParent", async () => {
      const folders = vscode.workspace.workspaceFolders;
      if (!folders || folders.length === 0) {
        vscode.window.showWarningMessage(
          "Folder As Root: no workspace folder is open."
        );
        return;
      }

      const current = folders[0].uri;
      const parent = vscode.Uri.joinPath(current, "..");
      if (parent.fsPath === current.fsPath) {
        vscode.window.showInformationMessage(
          "Folder As Root: already at filesystem root."
        );
        return;
      }

      await vscode.commands.executeCommand("vscode.openFolder", parent, {
        forceReuseWindow: true,
      });
    })
  );
}

function pickTarget(
  clicked?: vscode.Uri,
  selected?: vscode.Uri[]
): vscode.Uri | undefined {
  if (selected && selected.length > 0) return selected[0];
  if (clicked) return clicked;
  return undefined;
}

export function deactivate() {}
