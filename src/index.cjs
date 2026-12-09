'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchOnlineSellers: { path: "/rest/biz_search_seller", method: "POST" },
};

/** 온라인 셀러·쇼핑몰 사업자 검색 */
function searchOnlineSellers(input, options) {
	return request(OPS.searchOnlineSellers, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchOnlineSellers: bind(searchOnlineSellers),
	};
}

module.exports = searchOnlineSellers;
module.exports.default = searchOnlineSellers;
Object.assign(module.exports, { searchOnlineSellers, createClient, ApickError });
