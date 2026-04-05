"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChangeFileOperation = void 0;
var ChangeFileOperation;
(function (ChangeFileOperation) {
    /**
     * indicates what to do with the file
     */
    let operation;
    (function (operation) {
        operation["CREATE"] = "create";
        operation["UPDATE"] = "update";
        operation["DELETE"] = "delete";
    })(operation = ChangeFileOperation.operation || (ChangeFileOperation.operation = {}));
})(ChangeFileOperation || (exports.ChangeFileOperation = ChangeFileOperation = {}));
