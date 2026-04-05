"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOrgOption = void 0;
var CreateOrgOption;
(function (CreateOrgOption) {
    /**
     * possible values are `public` (default), `limited` or `private`
     */
    let visibility;
    (function (visibility) {
        visibility["PUBLIC"] = "public";
        visibility["LIMITED"] = "limited";
        visibility["PRIVATE"] = "private";
    })(visibility = CreateOrgOption.visibility || (CreateOrgOption.visibility = {}));
})(CreateOrgOption || (exports.CreateOrgOption = CreateOrgOption = {}));
