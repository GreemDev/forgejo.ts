"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateRepoOption = void 0;
var CreateRepoOption;
(function (CreateRepoOption) {
    /**
     * ObjectFormatName of the underlying git repository
     */
    let object_format_name;
    (function (object_format_name) {
        object_format_name["SHA1"] = "sha1";
        object_format_name["SHA256"] = "sha256";
    })(object_format_name = CreateRepoOption.object_format_name || (CreateRepoOption.object_format_name = {}));
    /**
     * TrustModel of the repository
     */
    let trust_model;
    (function (trust_model) {
        trust_model["DEFAULT"] = "default";
        trust_model["COLLABORATOR"] = "collaborator";
        trust_model["COMMITTER"] = "committer";
        trust_model["COLLABORATORCOMMITTER"] = "collaboratorcommitter";
    })(trust_model = CreateRepoOption.trust_model || (CreateRepoOption.trust_model = {}));
})(CreateRepoOption || (exports.CreateRepoOption = CreateRepoOption = {}));
