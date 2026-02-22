var stats = {
    type: "GROUP",
name: "All Requests",
path: "",
pathFormatted: "group_missing-name-b06d1",
stats: {
    "name": "All Requests",
    "numberOfRequests": {
        "total": "152500",
        "ok": "151892",
        "ko": "608"
    },
    "minResponseTime": {
        "total": "8",
        "ok": "23",
        "ko": "8"
    },
    "maxResponseTime": {
        "total": "11758",
        "ok": "11758",
        "ko": "687"
    },
    "meanResponseTime": {
        "total": "594",
        "ok": "596",
        "ko": "83"
    },
    "standardDeviation": {
        "total": "1046",
        "ok": "1048",
        "ko": "108"
    },
    "percentiles1": {
        "total": "223",
        "ok": "226",
        "ko": "101"
    },
    "percentiles2": {
        "total": "584",
        "ok": "586",
        "ko": "108"
    },
    "percentiles3": {
        "total": "1750",
        "ok": "1752",
        "ko": "207"
    },
    "percentiles4": {
        "total": "6294",
        "ok": "6305",
        "ko": "622"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 123821,
    "percentage": 81
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 7747,
    "percentage": 5
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 20324,
    "percentage": 13
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 608,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "847.222",
        "ok": "843.844",
        "ko": "3.378"
    }
},
contents: {
"group_get-entitlement-109b0": {
          type: "GROUP",
name: "Get entitlements one to ten scenario",
path: "Get entitlements one to ten scenario",
pathFormatted: "group_get-entitlement-109b0",
stats: {
    "name": "Get entitlements one to ten scenario",
    "numberOfRequests": {
        "total": "175",
        "ok": "174",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "8",
        "ok": "37",
        "ko": "8"
    },
    "maxResponseTime": {
        "total": "9803",
        "ok": "9803",
        "ko": "8"
    },
    "meanResponseTime": {
        "total": "611",
        "ok": "615",
        "ko": "8"
    },
    "standardDeviation": {
        "total": "1415",
        "ok": "1418",
        "ko": "0"
    },
    "percentiles1": {
        "total": "142",
        "ok": "143",
        "ko": "8"
    },
    "percentiles2": {
        "total": "332",
        "ok": "334",
        "ko": "8"
    },
    "percentiles3": {
        "total": "2569",
        "ok": "2572",
        "ko": "8"
    },
    "percentiles4": {
        "total": "7199",
        "ok": "7208",
        "ko": "8"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 2,
    "percentage": 1
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 172,
    "percentage": 98
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.972",
        "ok": "0.967",
        "ko": "0.006"
    }
},
contents: {
"req_getentitlements-e0a08": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_ten",
path: "Get entitlements one to ten scenario / GetEntitlementsByAccount_one_to_ten",
pathFormatted: "req_get-entitlement-8b2ea",
stats: {
    "name": "GetEntitlementsByAccount_one_to_ten",
    "numberOfRequests": {
        "total": "169",
        "ok": "168",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "8",
        "ok": "37",
        "ko": "8"
    },
    "maxResponseTime": {
        "total": "7821",
        "ok": "7821",
        "ko": "8"
    },
    "meanResponseTime": {
        "total": "546",
        "ok": "549",
        "ko": "8"
    },
    "standardDeviation": {
        "total": "1244",
        "ok": "1247",
        "ko": "0"
    },
    "percentiles1": {
        "total": "142",
        "ok": "142",
        "ko": "8"
    },
    "percentiles2": {
        "total": "317",
        "ok": "318",
        "ko": "8"
    },
    "percentiles3": {
        "total": "2403",
        "ok": "2422",
        "ko": "8"
    },
    "percentiles4": {
        "total": "6906",
        "ok": "6907",
        "ko": "8"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 146,
    "percentage": 86
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 4,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 18,
    "percentage": 11
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.939",
        "ok": "0.933",
        "ko": "0.006"
    }
}
    },"req_getentitlements-2128d": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_ten",
path: "Get entitlements one to ten scenario / GetEntitlementsByAccAndStatus_one_to_ten",
pathFormatted: "req_get-entitlement-36eb7",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_ten",
    "numberOfRequests": {
        "total": "6",
        "ok": "6",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "100",
        "ok": "100",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "9803",
        "ok": "9803",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "2445",
        "ok": "2445",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "3368",
        "ok": "3368",
        "ko": "-"
    },
    "percentiles1": {
        "total": "1249",
        "ok": "1249",
        "ko": "-"
    },
    "percentiles2": {
        "total": "1967",
        "ok": "1967",
        "ko": "-"
    },
    "percentiles3": {
        "total": "7893",
        "ok": "7893",
        "ko": "-"
    },
    "percentiles4": {
        "total": "9421",
        "ok": "9421",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 2,
    "percentage": 33
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 17
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 3,
    "percentage": 50
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.033",
        "ok": "0.033",
        "ko": "-"
    }
}
    }
}

     },"group_get-entitlement-fca7b": {
          type: "GROUP",
name: "Get entitlements one to one scenario",
path: "Get entitlements one to one scenario",
pathFormatted: "group_get-entitlement-fca7b",
stats: {
    "name": "Get entitlements one to one scenario",
    "numberOfRequests": {
        "total": "7672",
        "ok": "7668",
        "ko": "4"
    },
    "minResponseTime": {
        "total": "15",
        "ok": "27",
        "ko": "15"
    },
    "maxResponseTime": {
        "total": "10261",
        "ok": "10261",
        "ko": "308"
    },
    "meanResponseTime": {
        "total": "297",
        "ok": "297",
        "ko": "136"
    },
    "standardDeviation": {
        "total": "872",
        "ok": "873",
        "ko": "107"
    },
    "percentiles1": {
        "total": "113",
        "ok": "113",
        "ko": "110"
    },
    "percentiles2": {
        "total": "133",
        "ok": "133",
        "ko": "160"
    },
    "percentiles3": {
        "total": "834",
        "ok": "834",
        "ko": "278"
    },
    "percentiles4": {
        "total": "5464",
        "ok": "5465",
        "ko": "302"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 3089,
    "percentage": 40
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 4185,
    "percentage": 55
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 394,
    "percentage": 5
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 4,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "42.622",
        "ok": "42.6",
        "ko": "0.022"
    }
},
contents: {
"req_getentitlements-da428": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_one",
path: "Get entitlements one to one scenario / GetEntitlementsByAccount_one_to_one",
pathFormatted: "req_get-entitlement-5ea06",
stats: {
    "name": "GetEntitlementsByAccount_one_to_one",
    "numberOfRequests": {
        "total": "7325",
        "ok": "7321",
        "ko": "4"
    },
    "minResponseTime": {
        "total": "15",
        "ok": "27",
        "ko": "15"
    },
    "maxResponseTime": {
        "total": "10261",
        "ok": "10261",
        "ko": "308"
    },
    "meanResponseTime": {
        "total": "296",
        "ok": "296",
        "ko": "136"
    },
    "standardDeviation": {
        "total": "868",
        "ok": "868",
        "ko": "107"
    },
    "percentiles1": {
        "total": "113",
        "ok": "113",
        "ko": "110"
    },
    "percentiles2": {
        "total": "133",
        "ok": "133",
        "ko": "160"
    },
    "percentiles3": {
        "total": "836",
        "ok": "836",
        "ko": "278"
    },
    "percentiles4": {
        "total": "5470",
        "ok": "5471",
        "ko": "302"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 6942,
    "percentage": 95
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 113,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 266,
    "percentage": 4
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 4,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "40.694",
        "ok": "40.672",
        "ko": "0.022"
    }
}
    },"req_getentitlements-c60e7": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndOrderItemId_one_to_one",
path: "Get entitlements one to one scenario / GetEntitlementsByAccAndOrderItemId_one_to_one",
pathFormatted: "req_get-entitlement-31f54",
stats: {
    "name": "GetEntitlementsByAccAndOrderItemId_one_to_one",
    "numberOfRequests": {
        "total": "61",
        "ok": "61",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "39",
        "ok": "39",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "7928",
        "ok": "7928",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "405",
        "ok": "405",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "1130",
        "ok": "1130",
        "ko": "-"
    },
    "percentiles1": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "percentiles2": {
        "total": "130",
        "ok": "130",
        "ko": "-"
    },
    "percentiles3": {
        "total": "1138",
        "ok": "1138",
        "ko": "-"
    },
    "percentiles4": {
        "total": "5543",
        "ok": "5543",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 55,
    "percentage": 90
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 3,
    "percentage": 5
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 3,
    "percentage": 5
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.339",
        "ok": "0.339",
        "ko": "-"
    }
}
    },"req_getentitlements-aa7d6": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_one",
path: "Get entitlements one to one scenario / GetEntitlementsByAccAndStatus_one_to_one",
pathFormatted: "req_get-entitlement-90039",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_one",
    "numberOfRequests": {
        "total": "221",
        "ok": "221",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "30",
        "ok": "30",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "9622",
        "ok": "9622",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "307",
        "ok": "307",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "982",
        "ok": "982",
        "ko": "-"
    },
    "percentiles1": {
        "total": "113",
        "ok": "113",
        "ko": "-"
    },
    "percentiles2": {
        "total": "133",
        "ok": "133",
        "ko": "-"
    },
    "percentiles3": {
        "total": "698",
        "ok": "698",
        "ko": "-"
    },
    "percentiles4": {
        "total": "5179",
        "ok": "5179",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 213,
    "percentage": 96
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 7,
    "percentage": 3
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "1.228",
        "ok": "1.228",
        "ko": "-"
    }
}
    },"req_getentitlements-615ec": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndOrder_one_to_one",
path: "Get entitlements one to one scenario / GetEntitlementsByAccAndOrder_one_to_one",
pathFormatted: "req_get-entitlement-81c85",
stats: {
    "name": "GetEntitlementsByAccAndOrder_one_to_one",
    "numberOfRequests": {
        "total": "65",
        "ok": "65",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "34",
        "ok": "34",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "3800",
        "ok": "3800",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "278",
        "ok": "278",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "623",
        "ok": "623",
        "ko": "-"
    },
    "percentiles1": {
        "total": "115",
        "ok": "115",
        "ko": "-"
    },
    "percentiles2": {
        "total": "139",
        "ok": "139",
        "ko": "-"
    },
    "percentiles3": {
        "total": "631",
        "ok": "631",
        "ko": "-"
    },
    "percentiles4": {
        "total": "3625",
        "ok": "3625",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 62,
    "percentage": 95
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 2,
    "percentage": 3
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.361",
        "ok": "0.361",
        "ko": "-"
    }
}
    }
}

     },"group_get-entitlement-6e5a1": {
          type: "GROUP",
name: "Get entitlements one to hundred scenario",
path: "Get entitlements one to hundred scenario",
pathFormatted: "group_get-entitlement-6e5a1",
stats: {
    "name": "Get entitlements one to hundred scenario",
    "numberOfRequests": {
        "total": "15",
        "ok": "13",
        "ko": "2"
    },
    "minResponseTime": {
        "total": "115",
        "ok": "121",
        "ko": "115"
    },
    "maxResponseTime": {
        "total": "2755",
        "ok": "2755",
        "ko": "488"
    },
    "meanResponseTime": {
        "total": "781",
        "ok": "854",
        "ko": "302"
    },
    "standardDeviation": {
        "total": "636",
        "ok": "648",
        "ko": "187"
    },
    "percentiles1": {
        "total": "577",
        "ok": "618",
        "ko": "302"
    },
    "percentiles2": {
        "total": "790",
        "ok": "816",
        "ko": "395"
    },
    "percentiles3": {
        "total": "1930",
        "ok": "2048",
        "ko": "469"
    },
    "percentiles4": {
        "total": "2590",
        "ok": "2614",
        "ko": "484"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 0,
    "percentage": 0
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 13,
    "percentage": 87
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 2,
    "percentage": 13
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.083",
        "ok": "0.072",
        "ko": "0.011"
    }
},
contents: {
"req_getentitlements-ad6f7": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_hundred",
path: "Get entitlements one to hundred scenario / GetEntitlementsByAccount_one_to_hundred",
pathFormatted: "req_get-entitlement-368d7",
stats: {
    "name": "GetEntitlementsByAccount_one_to_hundred",
    "numberOfRequests": {
        "total": "89",
        "ok": "89",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "106",
        "ok": "106",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "8974",
        "ok": "8974",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "745",
        "ok": "745",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "1769",
        "ok": "1769",
        "ko": "-"
    },
    "percentiles1": {
        "total": "207",
        "ok": "207",
        "ko": "-"
    },
    "percentiles2": {
        "total": "316",
        "ok": "316",
        "ko": "-"
    },
    "percentiles3": {
        "total": "5886",
        "ok": "5886",
        "ko": "-"
    },
    "percentiles4": {
        "total": "8156",
        "ok": "8156",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 80,
    "percentage": 90
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 1
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 8,
    "percentage": 9
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.494",
        "ok": "0.494",
        "ko": "-"
    }
}
    },"req_entitlement-get-89013": {
        type: "REQUEST",
        name: "entitlement_GetEntitlementsByAccountAndPage One To Hundred",
path: "Get entitlements one to hundred scenario / entitlement_GetEntitlementsByAccountAndPage One To Hundred",
pathFormatted: "req_get-entitlement-351fe",
stats: {
    "name": "entitlement_GetEntitlementsByAccountAndPage One To Hundred",
    "numberOfRequests": {
        "total": "79",
        "ok": "78",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "16",
        "ok": "101",
        "ko": "16"
    },
    "maxResponseTime": {
        "total": "7326",
        "ok": "7326",
        "ko": "16"
    },
    "meanResponseTime": {
        "total": "597",
        "ok": "604",
        "ko": "16"
    },
    "standardDeviation": {
        "total": "1308",
        "ok": "1314",
        "ko": "0"
    },
    "percentiles1": {
        "total": "131",
        "ok": "134",
        "ko": "16"
    },
    "percentiles2": {
        "total": "310",
        "ok": "310",
        "ko": "16"
    },
    "percentiles3": {
        "total": "3340",
        "ok": "3371",
        "ko": "16"
    },
    "percentiles4": {
        "total": "6162",
        "ok": "6177",
        "ko": "16"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 67,
    "percentage": 85
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 3,
    "percentage": 4
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 8,
    "percentage": 10
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.439",
        "ok": "0.433",
        "ko": "0.006"
    }
}
    },"req_getentitlements-63c4f": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_hundred",
path: "Get entitlements one to hundred scenario / GetEntitlementsByAccAndStatus_one_to_hundred",
pathFormatted: "req_get-entitlement-75968",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_hundred",
    "numberOfRequests": {
        "total": "4",
        "ok": "3",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "115",
        "ok": "121",
        "ko": "115"
    },
    "maxResponseTime": {
        "total": "816",
        "ok": "816",
        "ko": "115"
    },
    "meanResponseTime": {
        "total": "375",
        "ok": "462",
        "ko": "115"
    },
    "standardDeviation": {
        "total": "288",
        "ok": "284",
        "ko": "0"
    },
    "percentiles1": {
        "total": "285",
        "ok": "449",
        "ko": "115"
    },
    "percentiles2": {
        "total": "541",
        "ok": "633",
        "ko": "115"
    },
    "percentiles3": {
        "total": "761",
        "ok": "779",
        "ko": "115"
    },
    "percentiles4": {
        "total": "805",
        "ok": "809",
        "ko": "115"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 2,
    "percentage": 50
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 25
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 25
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.022",
        "ok": "0.017",
        "ko": "0.006"
    }
}
    }
}

     },"group_get-entitlement-1d6af": {
          type: "GROUP",
name: "Get entitlements one to fifty scenario",
path: "Get entitlements one to fifty scenario",
pathFormatted: "group_get-entitlement-1d6af",
stats: {
    "name": "Get entitlements one to fifty scenario",
    "numberOfRequests": {
        "total": "57",
        "ok": "54",
        "ko": "3"
    },
    "minResponseTime": {
        "total": "18",
        "ok": "194",
        "ko": "18"
    },
    "maxResponseTime": {
        "total": "9606",
        "ok": "9606",
        "ko": "8276"
    },
    "meanResponseTime": {
        "total": "1002",
        "ok": "897",
        "ko": "2898"
    },
    "standardDeviation": {
        "total": "1956",
        "ok": "1738",
        "ko": "3806"
    },
    "percentiles1": {
        "total": "340",
        "ok": "334",
        "ko": "400"
    },
    "percentiles2": {
        "total": "584",
        "ok": "564",
        "ko": "4338"
    },
    "percentiles3": {
        "total": "6196",
        "ok": "3287",
        "ko": "7488"
    },
    "percentiles4": {
        "total": "8861",
        "ok": "8508",
        "ko": "8118"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 0,
    "percentage": 0
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 53,
    "percentage": 93
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 3,
    "percentage": 5
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.317",
        "ok": "0.3",
        "ko": "0.017"
    }
},
contents: {
"req_getentitlements-7bfd8": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_fifty",
path: "Get entitlements one to fifty scenario / GetEntitlementsByAccount_one_to_fifty",
pathFormatted: "req_get-entitlement-abb4a",
stats: {
    "name": "GetEntitlementsByAccount_one_to_fifty",
    "numberOfRequests": {
        "total": "108",
        "ok": "107",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "18",
        "ok": "78",
        "ko": "18"
    },
    "maxResponseTime": {
        "total": "7862",
        "ok": "7862",
        "ko": "18"
    },
    "meanResponseTime": {
        "total": "508",
        "ok": "512",
        "ko": "18"
    },
    "standardDeviation": {
        "total": "1101",
        "ok": "1105",
        "ko": "0"
    },
    "percentiles1": {
        "total": "153",
        "ok": "153",
        "ko": "18"
    },
    "percentiles2": {
        "total": "325",
        "ok": "326",
        "ko": "18"
    },
    "percentiles3": {
        "total": "1979",
        "ok": "1991",
        "ko": "18"
    },
    "percentiles4": {
        "total": "5480",
        "ok": "5491",
        "ko": "18"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 95,
    "percentage": 88
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 3,
    "percentage": 3
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 9,
    "percentage": 8
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.6",
        "ok": "0.594",
        "ko": "0.006"
    }
}
    },"req_getentitlements-7a68d": {
        type: "REQUEST",
        name: "GetEntitlementsByAccountAndPage_one_to_fifty",
path: "Get entitlements one to fifty scenario / GetEntitlementsByAccountAndPage_one_to_fifty",
pathFormatted: "req_get-entitlement-085a6",
stats: {
    "name": "GetEntitlementsByAccountAndPage_one_to_fifty",
    "numberOfRequests": {
        "total": "55",
        "ok": "53",
        "ko": "2"
    },
    "minResponseTime": {
        "total": "100",
        "ok": "100",
        "ko": "103"
    },
    "maxResponseTime": {
        "total": "7965",
        "ok": "7965",
        "ko": "105"
    },
    "meanResponseTime": {
        "total": "546",
        "ok": "563",
        "ko": "104"
    },
    "standardDeviation": {
        "total": "1339",
        "ok": "1361",
        "ko": "1"
    },
    "percentiles1": {
        "total": "129",
        "ok": "130",
        "ko": "104"
    },
    "percentiles2": {
        "total": "219",
        "ok": "228",
        "ko": "105"
    },
    "percentiles3": {
        "total": "2147",
        "ok": "2282",
        "ko": "105"
    },
    "percentiles4": {
        "total": "6756",
        "ok": "6801",
        "ko": "105"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 45,
    "percentage": 82
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 3,
    "percentage": 5
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 5,
    "percentage": 9
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 2,
    "percentage": 4
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.306",
        "ok": "0.294",
        "ko": "0.011"
    }
}
    },"req_getentitlements-a3305": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_fifty",
path: "Get entitlements one to fifty scenario / GetEntitlementsByAccAndStatus_one_to_fifty",
pathFormatted: "req_get-entitlement-939ce",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_fifty",
    "numberOfRequests": {
        "total": "6",
        "ok": "6",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "103",
        "ok": "103",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "1245",
        "ok": "1245",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "339",
        "ok": "339",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "408",
        "ok": "408",
        "ko": "-"
    },
    "percentiles1": {
        "total": "181",
        "ok": "181",
        "ko": "-"
    },
    "percentiles2": {
        "total": "214",
        "ok": "214",
        "ko": "-"
    },
    "percentiles3": {
        "total": "987",
        "ok": "987",
        "ko": "-"
    },
    "percentiles4": {
        "total": "1193",
        "ok": "1193",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 5,
    "percentage": 83
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 1,
    "percentage": 17
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.033",
        "ok": "0.033",
        "ko": "-"
    }
}
    },"req_getentitlements-f9291": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatusAndPage_one_to_fifty",
path: "Get entitlements one to fifty scenario / GetEntitlementsByAccAndStatusAndPage_one_to_fifty",
pathFormatted: "req_get-entitlement-6d86a",
stats: {
    "name": "GetEntitlementsByAccAndStatusAndPage_one_to_fifty",
    "numberOfRequests": {
        "total": "3",
        "ok": "3",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "110",
        "ok": "110",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "219",
        "ok": "219",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "51",
        "ok": "51",
        "ko": "-"
    },
    "percentiles1": {
        "total": "111",
        "ok": "111",
        "ko": "-"
    },
    "percentiles2": {
        "total": "165",
        "ok": "165",
        "ko": "-"
    },
    "percentiles3": {
        "total": "208",
        "ok": "208",
        "ko": "-"
    },
    "percentiles4": {
        "total": "217",
        "ok": "217",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 3,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.017",
        "ok": "0.017",
        "ko": "-"
    }
}
    }
}

     },"group_get-entitlement-c7b8e": {
          type: "GROUP",
name: "Get entitlements one to two scenario",
path: "Get entitlements one to two scenario",
pathFormatted: "group_get-entitlement-c7b8e",
stats: {
    "name": "Get entitlements one to two scenario",
    "numberOfRequests": {
        "total": "3868",
        "ok": "3864",
        "ko": "4"
    },
    "minResponseTime": {
        "total": "11",
        "ok": "27",
        "ko": "11"
    },
    "maxResponseTime": {
        "total": "11758",
        "ok": "11758",
        "ko": "109"
    },
    "meanResponseTime": {
        "total": "288",
        "ok": "288",
        "ko": "38"
    },
    "standardDeviation": {
        "total": "867",
        "ok": "867",
        "ko": "41"
    },
    "percentiles1": {
        "total": "113",
        "ok": "113",
        "ko": "15"
    },
    "percentiles2": {
        "total": "135",
        "ok": "135",
        "ko": "41"
    },
    "percentiles3": {
        "total": "732",
        "ok": "732",
        "ko": "95"
    },
    "percentiles4": {
        "total": "4962",
        "ok": "4968",
        "ko": "106"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1681,
    "percentage": 43
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 2010,
    "percentage": 52
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 173,
    "percentage": 4
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 4,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "21.489",
        "ok": "21.467",
        "ko": "0.022"
    }
},
contents: {
"req_getentitlements-2de51": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_two",
path: "Get entitlements one to two scenario / GetEntitlementsByAccount_one_to_two",
pathFormatted: "req_get-entitlement-21757",
stats: {
    "name": "GetEntitlementsByAccount_one_to_two",
    "numberOfRequests": {
        "total": "3672",
        "ok": "3668",
        "ko": "4"
    },
    "minResponseTime": {
        "total": "11",
        "ok": "27",
        "ko": "11"
    },
    "maxResponseTime": {
        "total": "11758",
        "ok": "11758",
        "ko": "109"
    },
    "meanResponseTime": {
        "total": "281",
        "ok": "281",
        "ko": "38"
    },
    "standardDeviation": {
        "total": "843",
        "ok": "843",
        "ko": "41"
    },
    "percentiles1": {
        "total": "114",
        "ok": "114",
        "ko": "15"
    },
    "percentiles2": {
        "total": "135",
        "ok": "135",
        "ko": "41"
    },
    "percentiles3": {
        "total": "717",
        "ok": "718",
        "ko": "95"
    },
    "percentiles4": {
        "total": "4625",
        "ok": "4631",
        "ko": "106"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 3498,
    "percentage": 95
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 53,
    "percentage": 1
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 117,
    "percentage": 3
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 4,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "20.4",
        "ok": "20.378",
        "ko": "0.022"
    }
}
    },"req_getentitlements-ffefc": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_two",
path: "Get entitlements one to two scenario / GetEntitlementsByAccAndStatus_one_to_two",
pathFormatted: "req_get-entitlement-59d48",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_two",
    "numberOfRequests": {
        "total": "109",
        "ok": "109",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "30",
        "ok": "30",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "8314",
        "ok": "8314",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "454",
        "ok": "454",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "1382",
        "ok": "1382",
        "ko": "-"
    },
    "percentiles1": {
        "total": "114",
        "ok": "114",
        "ko": "-"
    },
    "percentiles2": {
        "total": "131",
        "ok": "131",
        "ko": "-"
    },
    "percentiles3": {
        "total": "1435",
        "ok": "1435",
        "ko": "-"
    },
    "percentiles4": {
        "total": "7667",
        "ok": "7667",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 101,
    "percentage": 93
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 2,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 6,
    "percentage": 6
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.606",
        "ok": "0.606",
        "ko": "-"
    }
}
    },"req_getentitlements-d9130": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndOrder_one_to_two",
path: "Get entitlements one to two scenario / GetEntitlementsByAccAndOrder_one_to_two",
pathFormatted: "req_get-entitlement-9d10a",
stats: {
    "name": "GetEntitlementsByAccAndOrder_one_to_two",
    "numberOfRequests": {
        "total": "47",
        "ok": "47",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "34",
        "ok": "34",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "4256",
        "ok": "4256",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "323",
        "ok": "323",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "840",
        "ok": "840",
        "ko": "-"
    },
    "percentiles1": {
        "total": "110",
        "ok": "110",
        "ko": "-"
    },
    "percentiles2": {
        "total": "128",
        "ok": "128",
        "ko": "-"
    },
    "percentiles3": {
        "total": "832",
        "ok": "832",
        "ko": "-"
    },
    "percentiles4": {
        "total": "4246",
        "ok": "4246",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 44,
    "percentage": 94
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 2,
    "percentage": 4
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.261",
        "ok": "0.261",
        "ko": "-"
    }
}
    },"req_getentitlements-ba74a": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndOrderItemId_one_to_two",
path: "Get entitlements one to two scenario / GetEntitlementsByAccAndOrderItemId_one_to_two",
pathFormatted: "req_get-entitlement-bb36e",
stats: {
    "name": "GetEntitlementsByAccAndOrderItemId_one_to_two",
    "numberOfRequests": {
        "total": "40",
        "ok": "40",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "36",
        "ok": "36",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "7011",
        "ok": "7011",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "398",
        "ok": "398",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "1177",
        "ok": "1177",
        "ko": "-"
    },
    "percentiles1": {
        "total": "113",
        "ok": "113",
        "ko": "-"
    },
    "percentiles2": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "percentiles3": {
        "total": "937",
        "ok": "937",
        "ko": "-"
    },
    "percentiles4": {
        "total": "5579",
        "ok": "5579",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 37,
    "percentage": 93
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 3
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 2,
    "percentage": 5
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.222",
        "ok": "0.222",
        "ko": "-"
    }
}
    }
}

     },"group_get-entitlement-7daaa": {
          type: "GROUP",
name: "Get entitlements one to five scenario",
path: "Get entitlements one to five scenario",
pathFormatted: "group_get-entitlement-7daaa",
stats: {
    "name": "Get entitlements one to five scenario",
    "numberOfRequests": {
        "total": "172",
        "ok": "171",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "35",
        "ok": "35",
        "ko": "103"
    },
    "maxResponseTime": {
        "total": "9499",
        "ok": "9499",
        "ko": "103"
    },
    "meanResponseTime": {
        "total": "601",
        "ok": "604",
        "ko": "103"
    },
    "standardDeviation": {
        "total": "1416",
        "ok": "1420",
        "ko": "0"
    },
    "percentiles1": {
        "total": "135",
        "ok": "135",
        "ko": "103"
    },
    "percentiles2": {
        "total": "239",
        "ok": "240",
        "ko": "103"
    },
    "percentiles3": {
        "total": "3924",
        "ok": "3927",
        "ko": "103"
    },
    "percentiles4": {
        "total": "6916",
        "ok": "6934",
        "ko": "103"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 2,
    "percentage": 1
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 1,
    "percentage": 1
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 168,
    "percentage": 98
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.956",
        "ok": "0.95",
        "ko": "0.006"
    }
},
contents: {
"req_getentitlements-42ae4": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_five",
path: "Get entitlements one to five scenario / GetEntitlementsByAccount_one_to_five",
pathFormatted: "req_get-entitlement-726be",
stats: {
    "name": "GetEntitlementsByAccount_one_to_five",
    "numberOfRequests": {
        "total": "164",
        "ok": "163",
        "ko": "1"
    },
    "minResponseTime": {
        "total": "35",
        "ok": "35",
        "ko": "103"
    },
    "maxResponseTime": {
        "total": "9499",
        "ok": "9499",
        "ko": "103"
    },
    "meanResponseTime": {
        "total": "625",
        "ok": "628",
        "ko": "103"
    },
    "standardDeviation": {
        "total": "1446",
        "ok": "1450",
        "ko": "0"
    },
    "percentiles1": {
        "total": "139",
        "ok": "139",
        "ko": "103"
    },
    "percentiles2": {
        "total": "260",
        "ok": "271",
        "ko": "103"
    },
    "percentiles3": {
        "total": "3949",
        "ok": "3952",
        "ko": "103"
    },
    "percentiles4": {
        "total": "7060",
        "ok": "7079",
        "ko": "103"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 142,
    "percentage": 87
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 2,
    "percentage": 1
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 19,
    "percentage": 12
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 1,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.911",
        "ok": "0.906",
        "ko": "0.006"
    }
}
    },"req_getentitlements-b65e4": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndOrderItemId_one_to_five",
path: "Get entitlements one to five scenario / GetEntitlementsByAccAndOrderItemId_one_to_five",
pathFormatted: "req_get-entitlement-a60e0",
stats: {
    "name": "GetEntitlementsByAccAndOrderItemId_one_to_five",
    "numberOfRequests": {
        "total": "4",
        "ok": "4",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "35",
        "ok": "35",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "135",
        "ok": "135",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "98",
        "ok": "98",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "38",
        "ok": "38",
        "ko": "-"
    },
    "percentiles1": {
        "total": "110",
        "ok": "110",
        "ko": "-"
    },
    "percentiles2": {
        "total": "118",
        "ok": "118",
        "ko": "-"
    },
    "percentiles3": {
        "total": "132",
        "ok": "132",
        "ko": "-"
    },
    "percentiles4": {
        "total": "134",
        "ok": "134",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 4,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.022",
        "ok": "0.022",
        "ko": "-"
    }
}
    },"req_getentitlements-284d9": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_five",
path: "Get entitlements one to five scenario / GetEntitlementsByAccAndStatus_one_to_five",
pathFormatted: "req_get-entitlement-eef32",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_five",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "percentiles2": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "percentiles3": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "percentiles4": {
        "total": "112",
        "ok": "112",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_getentitlements-a268e": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndOrder_one_to_five",
path: "Get entitlements one to five scenario / GetEntitlementsByAccAndOrder_one_to_five",
pathFormatted: "req_get-entitlement-d2d23",
stats: {
    "name": "GetEntitlementsByAccAndOrder_one_to_five",
    "numberOfRequests": {
        "total": "3",
        "ok": "3",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "72",
        "ok": "72",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "218",
        "ok": "218",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "139",
        "ok": "139",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "60",
        "ok": "60",
        "ko": "-"
    },
    "percentiles1": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "percentiles2": {
        "total": "173",
        "ok": "173",
        "ko": "-"
    },
    "percentiles3": {
        "total": "209",
        "ok": "209",
        "ko": "-"
    },
    "percentiles4": {
        "total": "216",
        "ok": "216",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 3,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.017",
        "ok": "0.017",
        "ko": "-"
    }
}
    }
}

     },"group_get-entitlement-00b8e": {
          type: "GROUP",
name: "Get entitlements one to twenty five scenario",
path: "Get entitlements one to twenty five scenario",
pathFormatted: "group_get-entitlement-00b8e",
stats: {
    "name": "Get entitlements one to twenty five scenario",
    "numberOfRequests": {
        "total": "172",
        "ok": "170",
        "ko": "2"
    },
    "minResponseTime": {
        "total": "0",
        "ok": "0",
        "ko": "13"
    },
    "maxResponseTime": {
        "total": "9781",
        "ok": "9781",
        "ko": "206"
    },
    "meanResponseTime": {
        "total": "624",
        "ok": "630",
        "ko": "110"
    },
    "standardDeviation": {
        "total": "1496",
        "ok": "1504",
        "ko": "97"
    },
    "percentiles1": {
        "total": "195",
        "ok": "195",
        "ko": "110"
    },
    "percentiles2": {
        "total": "311",
        "ok": "314",
        "ko": "158"
    },
    "percentiles3": {
        "total": "3645",
        "ok": "3688",
        "ko": "196"
    },
    "percentiles4": {
        "total": "7697",
        "ok": "7739",
        "ko": "204"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 3,
    "percentage": 2
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 167,
    "percentage": 97
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 2,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.956",
        "ok": "0.944",
        "ko": "0.011"
    }
},
contents: {
"req_getentitlements-d156b": {
        type: "REQUEST",
        name: "GetEntitlementsByAccount_one_to_twenty_five",
path: "Get entitlements one to twenty five scenario / GetEntitlementsByAccount_one_to_twenty_five",
pathFormatted: "req_get-entitlement-7e684",
stats: {
    "name": "GetEntitlementsByAccount_one_to_twenty_five",
    "numberOfRequests": {
        "total": "167",
        "ok": "165",
        "ko": "2"
    },
    "minResponseTime": {
        "total": "13",
        "ok": "101",
        "ko": "13"
    },
    "maxResponseTime": {
        "total": "9781",
        "ok": "9781",
        "ko": "206"
    },
    "meanResponseTime": {
        "total": "636",
        "ok": "643",
        "ko": "110"
    },
    "standardDeviation": {
        "total": "1516",
        "ok": "1524",
        "ko": "97"
    },
    "percentiles1": {
        "total": "189",
        "ok": "189",
        "ko": "110"
    },
    "percentiles2": {
        "total": "312",
        "ok": "315",
        "ko": "158"
    },
    "percentiles3": {
        "total": "3753",
        "ok": "3796",
        "ko": "196"
    },
    "percentiles4": {
        "total": "7801",
        "ok": "7843",
        "ko": "204"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 142,
    "percentage": 85
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 8,
    "percentage": 5
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 15,
    "percentage": 9
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 2,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.928",
        "ok": "0.917",
        "ko": "0.011"
    }
}
    },"req_getentitlements-d5549": {
        type: "REQUEST",
        name: "GetEntitlementsByAccAndStatus_one_to_twenty_five",
path: "Get entitlements one to twenty five scenario / GetEntitlementsByAccAndStatus_one_to_twenty_five",
pathFormatted: "req_get-entitlement-b9dd9",
stats: {
    "name": "GetEntitlementsByAccAndStatus_one_to_twenty_five",
    "numberOfRequests": {
        "total": "4",
        "ok": "4",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "109",
        "ok": "109",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "485",
        "ok": "485",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "269",
        "ok": "269",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "136",
        "ok": "136",
        "ko": "-"
    },
    "percentiles1": {
        "total": "241",
        "ok": "241",
        "ko": "-"
    },
    "percentiles2": {
        "total": "307",
        "ok": "307",
        "ko": "-"
    },
    "percentiles3": {
        "total": "449",
        "ok": "449",
        "ko": "-"
    },
    "percentiles4": {
        "total": "478",
        "ok": "478",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 4,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.022",
        "ok": "0.022",
        "ko": "-"
    }
}
    }
}

     },"req_create-applicat-08760": {
        type: "REQUEST",
        name: "Create Application Token One",
path: "Create Application Token One",
pathFormatted: "req_create-applicat-08760",
stats: {
    "name": "Create Application Token One",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "percentiles2": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "percentiles3": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "percentiles4": {
        "total": "236",
        "ok": "236",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-6d0e8": {
        type: "REQUEST",
        name: "Create Application Token Two",
path: "Create Application Token Two",
pathFormatted: "req_create-applicat-6d0e8",
stats: {
    "name": "Create Application Token Two",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "percentiles2": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "percentiles3": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "percentiles4": {
        "total": "137",
        "ok": "137",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-20e83": {
        type: "REQUEST",
        name: "Create Application Token Three",
path: "Create Application Token Three",
pathFormatted: "req_create-applicat-20e83",
stats: {
    "name": "Create Application Token Three",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "percentiles2": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "percentiles3": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "percentiles4": {
        "total": "147",
        "ok": "147",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-c3aa8": {
        type: "REQUEST",
        name: "Create Application Token Four",
path: "Create Application Token Four",
pathFormatted: "req_create-applicat-c3aa8",
stats: {
    "name": "Create Application Token Four",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "percentiles2": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "percentiles3": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "percentiles4": {
        "total": "129",
        "ok": "129",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-1e608": {
        type: "REQUEST",
        name: "Create Application Token Five",
path: "Create Application Token Five",
pathFormatted: "req_create-applicat-1e608",
stats: {
    "name": "Create Application Token Five",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "percentiles2": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "percentiles3": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "percentiles4": {
        "total": "198",
        "ok": "198",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-cf0b2": {
        type: "REQUEST",
        name: "Create Application Token Six",
path: "Create Application Token Six",
pathFormatted: "req_create-applicat-cf0b2",
stats: {
    "name": "Create Application Token Six",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "percentiles2": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "percentiles3": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "percentiles4": {
        "total": "127",
        "ok": "127",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-0ffb4": {
        type: "REQUEST",
        name: "Create Application Token Seven",
path: "Create Application Token Seven",
pathFormatted: "req_create-applicat-0ffb4",
stats: {
    "name": "Create Application Token Seven",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "percentiles2": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "percentiles3": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "percentiles4": {
        "total": "126",
        "ok": "126",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-6036b": {
        type: "REQUEST",
        name: "Create Application Token Eight",
path: "Create Application Token Eight",
pathFormatted: "req_create-applicat-6036b",
stats: {
    "name": "Create Application Token Eight",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "percentiles2": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "percentiles3": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "percentiles4": {
        "total": "138",
        "ok": "138",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-6abfe": {
        type: "REQUEST",
        name: "Create Application Token Nine",
path: "Create Application Token Nine",
pathFormatted: "req_create-applicat-6abfe",
stats: {
    "name": "Create Application Token Nine",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "percentiles2": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "percentiles3": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "percentiles4": {
        "total": "178",
        "ok": "178",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-applicat-7ac69": {
        type: "REQUEST",
        name: "Create Application Token Ten",
path: "Create Application Token Ten",
pathFormatted: "req_create-applicat-7ac69",
stats: {
    "name": "Create Application Token Ten",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "percentiles2": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "percentiles3": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "percentiles4": {
        "total": "120",
        "ok": "120",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.006",
        "ok": "0.006",
        "ko": "-"
    }
}
    },"req_create-entitlem-edbef": {
        type: "REQUEST",
        name: "Create_Entitlement_V4",
path: "Create_Entitlement_V4",
pathFormatted: "req_create-entitlem-edbef",
stats: {
    "name": "Create_Entitlement_V4",
    "numberOfRequests": {
        "total": "35256",
        "ok": "35256",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "356",
        "ok": "356",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "4280",
        "ok": "4280",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "536",
        "ok": "536",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "116",
        "ok": "116",
        "ko": "-"
    },
    "percentiles1": {
        "total": "502",
        "ok": "502",
        "ko": "-"
    },
    "percentiles2": {
        "total": "588",
        "ok": "588",
        "ko": "-"
    },
    "percentiles3": {
        "total": "733",
        "ok": "733",
        "ko": "-"
    },
    "percentiles4": {
        "total": "856",
        "ok": "856",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 34392,
    "percentage": 98
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 845,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 19,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "195.867",
        "ok": "195.867",
        "ko": "-"
    }
}
    },"req_full-renewal-v4-c889b": {
        type: "REQUEST",
        name: "Full_Renewal_V4_1",
path: "Full_Renewal_V4_1",
pathFormatted: "req_full-renewal-v4-c889b",
stats: {
    "name": "Full_Renewal_V4_1",
    "numberOfRequests": {
        "total": "8793",
        "ok": "8783",
        "ko": "10"
    },
    "minResponseTime": {
        "total": "488",
        "ok": "807",
        "ko": "488"
    },
    "maxResponseTime": {
        "total": "5189",
        "ok": "5189",
        "ko": "687"
    },
    "meanResponseTime": {
        "total": "1208",
        "ok": "1209",
        "ko": "580"
    },
    "standardDeviation": {
        "total": "156",
        "ok": "154",
        "ko": "62"
    },
    "percentiles1": {
        "total": "1181",
        "ok": "1181",
        "ko": "588"
    },
    "percentiles2": {
        "total": "1276",
        "ok": "1276",
        "ko": "621"
    },
    "percentiles3": {
        "total": "1457",
        "ok": "1457",
        "ko": "667"
    },
    "percentiles4": {
        "total": "1609",
        "ok": "1609",
        "ko": "683"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 0,
    "percentage": 0
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 4950,
    "percentage": 56
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 3833,
    "percentage": 44
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 10,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "48.85",
        "ok": "48.794",
        "ko": "0.056"
    }
}
    },"req_partial-upgrade-90529": {
        type: "REQUEST",
        name: "Partial_Upgrade_V4_1",
path: "Partial_Upgrade_V4_1",
pathFormatted: "req_partial-upgrade-90529",
stats: {
    "name": "Partial_Upgrade_V4_1",
    "numberOfRequests": {
        "total": "8762",
        "ok": "8751",
        "ko": "11"
    },
    "minResponseTime": {
        "total": "463",
        "ok": "1056",
        "ko": "463"
    },
    "maxResponseTime": {
        "total": "6109",
        "ok": "6109",
        "ko": "669"
    },
    "meanResponseTime": {
        "total": "1641",
        "ok": "1643",
        "ko": "568"
    },
    "standardDeviation": {
        "total": "196",
        "ok": "192",
        "ko": "75"
    },
    "percentiles1": {
        "total": "1617",
        "ok": "1617",
        "ko": "598"
    },
    "percentiles2": {
        "total": "1725",
        "ok": "1725",
        "ko": "631"
    },
    "percentiles3": {
        "total": "1920",
        "ok": "1920",
        "ko": "657"
    },
    "percentiles4": {
        "total": "2063",
        "ok": "2063",
        "ko": "667"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 0,
    "percentage": 0
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 17,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 8734,
    "percentage": 100
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 11,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "48.678",
        "ok": "48.617",
        "ko": "0.061"
    }
}
    },"req_get-entitlement-29d56": {
        type: "REQUEST",
        name: "Get_Entitlement_By_Id_V4_1",
path: "Get_Entitlement_By_Id_V4_1",
pathFormatted: "req_get-entitlement-29d56",
stats: {
    "name": "Get_Entitlement_By_Id_V4_1",
    "numberOfRequests": {
        "total": "42794",
        "ok": "42461",
        "ko": "333"
    },
    "minResponseTime": {
        "total": "10",
        "ok": "23",
        "ko": "10"
    },
    "maxResponseTime": {
        "total": "10921",
        "ok": "10921",
        "ko": "310"
    },
    "meanResponseTime": {
        "total": "519",
        "ok": "523",
        "ko": "61"
    },
    "standardDeviation": {
        "total": "1294",
        "ok": "1298",
        "ko": "49"
    },
    "percentiles1": {
        "total": "121",
        "ok": "121",
        "ko": "22"
    },
    "percentiles2": {
        "total": "252",
        "ok": "255",
        "ko": "106"
    },
    "percentiles3": {
        "total": "2953",
        "ok": "2992",
        "ko": "113"
    },
    "percentiles4": {
        "total": "7270",
        "ok": "7281",
        "ko": "123"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 37744,
    "percentage": 88
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 951,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 3766,
    "percentage": 9
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 333,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "237.744",
        "ok": "235.894",
        "ko": "1.85"
    }
}
    },"req_get-parent-enti-f7692": {
        type: "REQUEST",
        name: "Get_Parent_Entitlement_By_Id_V4",
path: "Get_Parent_Entitlement_By_Id_V4",
pathFormatted: "req_get-parent-enti-f7692",
stats: {
    "name": "Get_Parent_Entitlement_By_Id_V4",
    "numberOfRequests": {
        "total": "28519",
        "ok": "28317",
        "ko": "202"
    },
    "minResponseTime": {
        "total": "8",
        "ok": "24",
        "ko": "8"
    },
    "maxResponseTime": {
        "total": "10144",
        "ok": "10144",
        "ko": "314"
    },
    "meanResponseTime": {
        "total": "542",
        "ok": "546",
        "ko": "73"
    },
    "standardDeviation": {
        "total": "1381",
        "ok": "1385",
        "ko": "58"
    },
    "percentiles1": {
        "total": "118",
        "ok": "118",
        "ko": "101"
    },
    "percentiles2": {
        "total": "213",
        "ok": "213",
        "ko": "109"
    },
    "percentiles3": {
        "total": "3553",
        "ok": "3579",
        "ko": "122"
    },
    "percentiles4": {
        "total": "7564",
        "ok": "7570",
        "ko": "306"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 25021,
    "percentage": 88
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 546,
    "percentage": 2
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 2750,
    "percentage": 10
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 202,
    "percentage": 1
},
    "meanNumberOfRequestsPerSecond": {
        "total": "158.439",
        "ok": "157.317",
        "ko": "1.122"
    }
}
    },"req_get-child-entit-0d6f4": {
        type: "REQUEST",
        name: "Get_Child_Entitlement_By_Id_V4",
path: "Get_Child_Entitlement_By_Id_V4",
pathFormatted: "req_get-child-entit-0d6f4",
stats: {
    "name": "Get_Child_Entitlement_By_Id_V4",
    "numberOfRequests": {
        "total": "15964",
        "ok": "15929",
        "ko": "35"
    },
    "minResponseTime": {
        "total": "11",
        "ok": "24",
        "ko": "11"
    },
    "maxResponseTime": {
        "total": "9909",
        "ok": "9909",
        "ko": "112"
    },
    "meanResponseTime": {
        "total": "321",
        "ok": "321",
        "ko": "61"
    },
    "standardDeviation": {
        "total": "934",
        "ok": "935",
        "ko": "45"
    },
    "percentiles1": {
        "total": "113",
        "ok": "113",
        "ko": "100"
    },
    "percentiles2": {
        "total": "133",
        "ok": "133",
        "ko": "105"
    },
    "percentiles3": {
        "total": "1084",
        "ok": "1088",
        "ko": "109"
    },
    "percentiles4": {
        "total": "5903",
        "ok": "5908",
        "ko": "111"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 14961,
    "percentage": 94
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 237,
    "percentage": 1
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 731,
    "percentage": 5
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 35,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "88.689",
        "ok": "88.494",
        "ko": "0.194"
    }
}
    }
}

}

function fillStats(stat){
    $("#numberOfRequests").append(stat.numberOfRequests.total);
    $("#numberOfRequestsOK").append(stat.numberOfRequests.ok);
    $("#numberOfRequestsKO").append(stat.numberOfRequests.ko);

    $("#minResponseTime").append(stat.minResponseTime.total);
    $("#minResponseTimeOK").append(stat.minResponseTime.ok);
    $("#minResponseTimeKO").append(stat.minResponseTime.ko);

    $("#maxResponseTime").append(stat.maxResponseTime.total);
    $("#maxResponseTimeOK").append(stat.maxResponseTime.ok);
    $("#maxResponseTimeKO").append(stat.maxResponseTime.ko);

    $("#meanResponseTime").append(stat.meanResponseTime.total);
    $("#meanResponseTimeOK").append(stat.meanResponseTime.ok);
    $("#meanResponseTimeKO").append(stat.meanResponseTime.ko);

    $("#standardDeviation").append(stat.standardDeviation.total);
    $("#standardDeviationOK").append(stat.standardDeviation.ok);
    $("#standardDeviationKO").append(stat.standardDeviation.ko);

    $("#percentiles1").append(stat.percentiles1.total);
    $("#percentiles1OK").append(stat.percentiles1.ok);
    $("#percentiles1KO").append(stat.percentiles1.ko);

    $("#percentiles2").append(stat.percentiles2.total);
    $("#percentiles2OK").append(stat.percentiles2.ok);
    $("#percentiles2KO").append(stat.percentiles2.ko);

    $("#percentiles3").append(stat.percentiles3.total);
    $("#percentiles3OK").append(stat.percentiles3.ok);
    $("#percentiles3KO").append(stat.percentiles3.ko);

    $("#percentiles4").append(stat.percentiles4.total);
    $("#percentiles4OK").append(stat.percentiles4.ok);
    $("#percentiles4KO").append(stat.percentiles4.ko);

    $("#meanNumberOfRequestsPerSecond").append(stat.meanNumberOfRequestsPerSecond.total);
    $("#meanNumberOfRequestsPerSecondOK").append(stat.meanNumberOfRequestsPerSecond.ok);
    $("#meanNumberOfRequestsPerSecondKO").append(stat.meanNumberOfRequestsPerSecond.ko);
}
