"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditTeamOption = void 0;
var EditTeamOption;
(function (EditTeamOption) {
    let permission;
    (function (permission) {
        permission["READ"] = "read";
        permission["WRITE"] = "write";
        permission["ADMIN"] = "admin";
    })(permission = EditTeamOption.permission || (EditTeamOption.permission = {}));
})(EditTeamOption || (exports.EditTeamOption = EditTeamOption = {}));
