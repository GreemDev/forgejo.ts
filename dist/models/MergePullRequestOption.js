"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MergePullRequestOption = void 0;
var MergePullRequestOption;
(function (MergePullRequestOption) {
    let Do;
    (function (Do) {
        Do["MERGE"] = "merge";
        Do["REBASE"] = "rebase";
        Do["REBASE_MERGE"] = "rebase-merge";
        Do["SQUASH"] = "squash";
        Do["FAST_FORWARD_ONLY"] = "fast-forward-only";
        Do["MANUALLY_MERGED"] = "manually-merged";
    })(Do = MergePullRequestOption.Do || (MergePullRequestOption.Do = {}));
})(MergePullRequestOption || (exports.MergePullRequestOption = MergePullRequestOption = {}));
