const agentSystem = require('./src/agents/orchestrator');

async function main() {
    console.log("--- STARTING ANTIGRAVITY MISSION ---");
    
    // 1. تشغيل النظام
    const state = await agentSystem.boot();
    console.log("System State:", state);

    // 2. تنفيذ مزامنة البيانات والـ AI
    const sync = await agentSystem.syncData();
    console.log("Sync Result:", sync);

    console.log("--- MISSION READY FOR VERCEL ---");
}

main();