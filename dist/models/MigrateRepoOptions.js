"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MigrateRepoOptions = void 0;
var MigrateRepoOptions;
(function (MigrateRepoOptions) {
    let service;
    (function (service) {
        service["GIT"] = "git";
        service["GITHUB"] = "github";
        service["GITEA"] = "gitea";
        service["GITLAB"] = "gitlab";
        service["GOGS"] = "gogs";
        service["ONEDEV"] = "onedev";
        service["GITBUCKET"] = "gitbucket";
        service["CODEBASE"] = "codebase";
    })(service = MigrateRepoOptions.service || (MigrateRepoOptions.service = {}));
})(MigrateRepoOptions || (exports.MigrateRepoOptions = MigrateRepoOptions = {}));
