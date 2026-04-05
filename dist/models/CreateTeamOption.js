"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTeamOption = void 0;
var CreateTeamOption;
(function (CreateTeamOption) {
    let permission;
    (function (permission) {
        permission["READ"] = "read";
        permission["WRITE"] = "write";
        permission["ADMIN"] = "admin";
    })(permission = CreateTeamOption.permission || (CreateTeamOption.permission = {}));
})(CreateTeamOption || (exports.CreateTeamOption = CreateTeamOption = {}));
