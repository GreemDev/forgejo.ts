"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateHookOption = void 0;
var CreateHookOption;
(function (CreateHookOption) {
    let type;
    (function (type) {
        type["FORGEJO"] = "forgejo";
        type["DINGTALK"] = "dingtalk";
        type["DISCORD"] = "discord";
        type["GITEA"] = "gitea";
        type["GOGS"] = "gogs";
        type["MSTEAMS"] = "msteams";
        type["SLACK"] = "slack";
        type["TELEGRAM"] = "telegram";
        type["FEISHU"] = "feishu";
        type["WECHATWORK"] = "wechatwork";
        type["PACKAGIST"] = "packagist";
    })(type = CreateHookOption.type || (CreateHookOption.type = {}));
})(CreateHookOption || (exports.CreateHookOption = CreateHookOption = {}));
