"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Cpu, Wrench, Lightbulb, Home, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  { icon: Wrench, text: "My furnace is making a clicking noise. What should I do?" },
  { icon: Cpu, text: "Is my water heater still under warranty?" },
  { icon: Lightbulb, text: "What maintenance should I do this spring?" },
  { icon: Home, text: "How do I winterize my lake house?" },
];

const simulatedResponses: Record<string, string> = {
  "my furnace is making a clicking noise. what should i do?": `Based on your home profile, I can see you have a **2017 Carrier 59SC5A080E21-14** furnace in the basement of your Maple Street Home. It was last serviced by **Northeast HVAC (Mike Reilly)** on October 22, 2025, and is still under warranty until October 2027.

**Clicking noises in a Carrier furnace** can indicate several things:

1. **Normal ignition sequence** — A few clicks when starting is normal. This is the igniter firing up.
2. **Flame sensor issue** — If clicking is repeated and the furnace fails to stay lit, the flame sensor may need cleaning. This is a common maintenance item.
3. **Relay or control board** — Rapid, continuous clicking could signal an electrical relay issue.

**My recommendation:**
- ✅ **DIY first:** Check your air filter (20x25x4 MERV 11 — I see it's been about 3 months since last replacement and is **overdue**). A clogged filter can cause operational issues.
- ⚠️ **Call your pro if clicking persists:** Since your unit is under warranty, contact Mike at Northeast HVAC: **(978) 555-0142**. They're Carrier certified and available 24/7 for emergencies.

Would you like me to create a maintenance task for the filter replacement, or schedule a service call with Northeast HVAC?`,

  "is my water heater still under warranty?": `Let me check your records...

Your **Rheem XG50T06EC36U1** water heater (50-gallon, gas) at the Maple Street Home:

| Detail | Value |
|--------|-------|
| Purchased | August 20, 2019 |
| Warranty Expiry | **August 20, 2025** |
| Status | ⚠️ **Warranty Expired** |
| Last Serviced | January 12, 2025 (tank flush, DIY) |

Unfortunately, the warranty expired about 8 months ago. I also see in your notes that the **anode rod is showing wear** and you planned to replace it within 6 months — that deadline has passed.

**Recommendations:**
1. **Replace the anode rod ASAP** — This is the #1 way to extend a water heater's life. Cost: ~$25-50 DIY, or $150-200 for a pro.
2. **Consider replacement planning** — At nearly 7 years old, this unit has about 5-6 years of life remaining. Start budgeting $1,200-$1,800 for replacement.
3. **Your plumber:** Dave Santos at Merrimack Valley Plumbing — **(978) 555-0287**

Want me to create a maintenance task for the anode rod replacement?`,

  "what maintenance should i do this spring?": `Great timing! Here's your personalized **Spring 2026 Maintenance Checklist** based on your two properties:

## 🏡 Maple Street Home (Newburyport, MA)

| Task | Status | Type | Due |
|------|--------|------|-----|
| Replace HVAC air filters | 🔴 **Overdue** | DIY | Apr 15 |
| AC spring startup & coil cleaning | 📅 Scheduled | Contractor (Northeast HVAC) | May 10 |
| Test smoke & CO detectors | ⏳ Upcoming | DIY | May 15 |
| Clean gutters and downspouts | ⏳ Upcoming | DIY | May 1 |

## 🏔️ Lake House (Meredith, NH)

| Task | Status | Type | Due |
|------|--------|------|-----|
| Well water quality test | ⏳ Upcoming | Contractor (Lakes Region Well) | Jun 1 |
| De-winterize: open water lines, check for burst pipes | ⏳ Recommended | DIY | May 1 |

**Priority #1:** Those air filters are overdue today. Filter size is 20x25x4 MERV 11 — I'd recommend ordering a 3-pack.

**Estimated spring maintenance cost:** ~$400 (contractor visits) + minimal DIY supplies.

Want me to generate a printable checklist, or schedule calls with your contractors?`,

  "how do i winterize my lake house?": `Based on your **Lake House** profile at 7 Lakeview Drive, Meredith, NH, here's a complete winterization checklist. Your home has a **well water system** and **propane boiler with radiant floors**, so there are some specific steps:

## Lake House Winterization Checklist

### Water System
- [ ] Turn off the well pump circuit breaker
- [ ] Open all faucets (hot and cold) to drain lines
- [ ] Flush all toilets and add RV antifreeze to bowls and tanks
- [ ] Drain the water heater
- [ ] Blow out supply lines with compressed air (or have Lakes Region Well & Pump do this: **(603) 555-0244**)
- [ ] Disconnect and drain any outdoor hoses

### Heating
- [ ] Set Buderus boiler to a low-temperature hold (55°F minimum to prevent pipe freezing in the radiant system)
- [ ] Ensure propane tank is at least 50% full for the winter
- [ ] Schedule a pre-season check if your boiler hasn't been serviced — *last service was Sept 28, 2025*, so you're good for this year

### General
- [ ] Clean and close the dock for the season
- [ ] Remove any perishables from the kitchen
- [ ] Set mini-split systems to "dry" mode or off
- [ ] Unplug non-essential appliances
- [ ] Check that smoke and CO detectors have fresh batteries
- [ ] Confirm insurance covers vacant property periods (your USAA policy **VP-9931204** — check with your agent)

**Note:** I see you've done this successfully each November. Your last winterization was November 1, 2025. Next one due: **November 2026**.

Want me to set a reminder for October to start planning?`,
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: messageText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const key = messageText.toLowerCase().trim().replace(/[?!.,]/g, "").replace(/\s+/g, " ");
      const matchedKey = Object.keys(simulatedResponses).find(
        (k) => key.includes(k.replace(/[?!.,]/g, "")) || k.replace(/[?!.,]/g, "").includes(key)
      );

      const response: Message = {
        id: `msg-${Date.now()}-resp`,
        role: "assistant",
        content: matchedKey
          ? simulatedResponses[matchedKey]
          : `I have access to your full home profile including:\n\n- **2 properties** (Maple Street Home & Lake House)\n- **8 tracked appliances** with service histories\n- **6 trusted contractors** in your rolodex\n- **10 maintenance tasks** on your schedule\n\nI can help with troubleshooting, maintenance planning, cost estimates, and contractor recommendations — all personalized to your specific equipment and history.\n\nTry asking me about a specific appliance issue, maintenance schedule, or home project!`,
      };

      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Bot className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Home Assistant</h1>
            <p className="text-sm text-gray-500">Powered by your home data — context-aware troubleshooting & advice</p>
          </div>
        </div>

        {/* Home Context Banner */}
        <div className="mt-3 bg-purple-50 border border-purple-100 rounded-lg p-3 flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-purple-700">
            <span className="font-semibold">Home Context Active:</span> I know your 2 properties, 8 appliances (makes, models, ages), 6 contractors, full service history, and maintenance schedule. Ask me anything about your home.
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <Bot className="w-16 h-16 text-gray-200 mb-4" />
            <h2 className="text-lg font-semibold text-gray-700 mb-2">How can I help with your home?</h2>
            <p className="text-sm text-gray-400 mb-6 max-w-md">
              I have full context on your properties, appliances, contractors, and maintenance history. Ask me anything.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 w-full max-w-lg">
              {suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q.text)}
                  className="flex items-center gap-3 p-3 text-left rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
                >
                  <q.icon className="w-4 h-4 text-purple-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{q.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-emerald-600 text-white"
                    : "bg-white border border-gray-200 text-gray-700"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
                    <Bot className="w-4 h-4 text-purple-500" />
                    <span className="text-xs font-semibold text-purple-600">HomeBase AI</span>
                  </div>
                )}
                <div className="text-sm whitespace-pre-wrap leading-relaxed prose prose-sm max-w-none [&_table]:text-xs [&_table]:border-collapse [&_th]:border [&_th]:border-gray-200 [&_th]:px-2 [&_th]:py-1 [&_th]:bg-gray-50 [&_td]:border [&_td]:border-gray-200 [&_td]:px-2 [&_td]:py-1">
                  {msg.content.split("\n").map((line, i) => {
                    // Simple markdown-like rendering
                    if (line.startsWith("## ")) {
                      return <h3 key={i} className="text-sm font-bold mt-3 mb-1">{line.replace("## ", "")}</h3>;
                    }
                    if (line.startsWith("### ")) {
                      return <h4 key={i} className="text-xs font-bold mt-2 mb-1">{line.replace("### ", "")}</h4>;
                    }
                    if (line.startsWith("- [ ] ")) {
                      return <div key={i} className="flex items-start gap-2 py-0.5"><input type="checkbox" className="mt-1" readOnly /><span>{line.replace("- [ ] ", "")}</span></div>;
                    }
                    // Bold text
                    const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                    return <p key={i} className="py-0.5" dangerouslySetInnerHTML={{ __html: formatted }} />;
                  })}
                </div>
              </div>
            </div>
          ))
        )}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-purple-500" />
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 pt-4 bg-gray-50">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about your home, appliances, maintenance..."
            className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-100"
            disabled={isTyping}
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            className="bg-purple-600 text-white px-4 py-2.5 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">
          Demo mode — responses are simulated. In production, this connects to Claude AI with your full home context.
        </p>
      </div>
    </div>
  );
}
