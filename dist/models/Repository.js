"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Repository = void 0;
var Repository;
(function (Repository) {
    /**
     * ObjectFormatName of the underlying git repository
     */
    let object_format_name;
    (function (object_format_name) {
        object_format_name["SHA1"] = "sha1";
        object_format_name["SHA256"] = "sha256";
    })(object_format_name = Repository.object_format_name || (Repository.object_format_name = {}));
})(Repository || (exports.Repository = Repository = {}));
