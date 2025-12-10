"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function generateRport(data) {
    if (data.type === "sales") {
        console.log(`Sales Report for ${data.region} -Total ${data.totalAmount}`);
    }
    else if (data.type === "marketing") {
        console.log(`Marketing Report for ${data.campaignName}`);
    }
}
generateRport({ type: "sales", region: "North", totalAmount: 1500 });
generateRport({ type: "marketing", campaignName: "Summer Pro" });
/*
interface UserData {
  type: "sales" | "marketing";
  region?: string;
  totalAmount?: number;
  campaignName?: string;
}

function reportGenerator(data: UserData) {
  if (data.type === "sales") {
    console.log(`Sales Report for ${data.region} - Total: ${data.totalAmount}`);
  } else if (data.type === "marketing") {
    console.log(`Marketing Report - Campaign: ${data.campaignName}`);
  }
}
*/ 
//# sourceMappingURL=reportGenerator.js.map