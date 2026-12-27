class Command {
  constructor(execute, undo) { this.execute = execute; this.undo = undo; }
}
const history = [];
function run(cmd) { cmd.execute(); history.push(cmd); }
function undo() { history.pop()?.undo(); }
