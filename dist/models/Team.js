"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Team = void 0;
var Team;
(function (Team) {
    let permission;
    (function (permission) {
        permission["NONE"] = "none";
        permission["READ"] = "read";
        permission["WRITE"] = "write";
        permission["ADMIN"] = "admin";
        permission["OWNER"] = "owner";
    })(permission = Team.permission || (Team.permission = {}));
})(Team || (exports.Team = Team = {}));
