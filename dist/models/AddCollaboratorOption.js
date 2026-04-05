"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddCollaboratorOption = void 0;
var AddCollaboratorOption;
(function (AddCollaboratorOption) {
    let permission;
    (function (permission) {
        permission["READ"] = "read";
        permission["WRITE"] = "write";
        permission["ADMIN"] = "admin";
    })(permission = AddCollaboratorOption.permission || (AddCollaboratorOption.permission = {}));
})(AddCollaboratorOption || (exports.AddCollaboratorOption = AddCollaboratorOption = {}));
