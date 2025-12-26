import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Send, Bot, User, Calendar, Users, FileText, Mic, MicOff } from "lucide-react";

const conversationHistory = [
  {
    id: 1,
    type: "bot",
    message: "Hello! I'm your HMS AI Assistant. I can help you book appointments, find patient information, and answer questions about hospital operations. How can I assist you today?",
    timestamp: "10:00 AM"
  },
  {
    id: 2,
    type: "user",
    message: "Book an appointment for John Smith with Dr. Johnson",
    timestamp: "10:01 AM"
  },
  {
    id: 3,
    type: "bot",
    message: "I'd be happy to help you book an appointment for John Smith with Dr. Johnson. Let me check Dr. Johnson's availability. What type of appointment is this for?",
    timestamp: "10:01 AM"
  },
  {
    id: 4,
    type: "user",
    message: "It's for a cardiology consultation",
    timestamp: "10:02 AM"
  },
  {
    id: 5,
    type: "bot",
    message: "Perfect! I found the following available slots for Dr. Johnson's cardiology consultations:\n\n• Tomorrow (Jan 21) at 2:00 PM\n• Thursday (Jan 22) at 10:30 AM\n• Friday (Jan 23) at 3:00 PM\n\nWhich slot would you prefer?",
    timestamp: "10:02 AM"
  },
];

const quickActions = [
  { icon: Calendar, text: "Book Appointment", action: "book-appointment" },
  { icon: Users, text: "Find Patient", action: "find-patient" },
  { icon: FileText, text: "Generate Report", action: "generate-report" },
  { icon: MessageSquare, text: "Staff Lookup", action: "staff-lookup" },
];

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleSendMessage = () => {
    if (message.trim()) {
      // In a real implementation, this would send the message to the AI
      setMessage("");
    }
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    // In a real implementation, this would start/stop voice recognition
  };

  const handleQuickAction = (action: string) => {
    const actionMessages = {
      "book-appointment": "Book an appointment for a patient",
      "find-patient": "Find patient information",
      "generate-report": "Generate a hospital report",
      "staff-lookup": "Look up staff member details"
    };
    setMessage(actionMessages[action as keyof typeof actionMessages] || "");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
          <p className="text-muted-foreground">
            Conversational AI for appointment booking and hospital management
          </p>
        </div>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
          Online
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="h-5 w-5" />
                <span>HMS AI Assistant</span>
              </CardTitle>
              <CardDescription>
                Natural language interface for hospital management tasks
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              {/* Conversation History */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 border rounded-lg bg-background/50">
                {conversationHistory.map((entry) => (
                  <div key={entry.id} className={`flex ${entry.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] rounded-lg p-3 ${
                      entry.type === "user" 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted"
                    }`}>
                      <div className="flex items-start space-x-2">
                        {entry.type === "bot" && <Bot className="h-4 w-4 mt-0.5 text-muted-foreground" />}
                        {entry.type === "user" && <User className="h-4 w-4 mt-0.5" />}
                        <div>
                          <p className="text-sm whitespace-pre-line">{entry.message}</p>
                          <p className={`text-xs mt-1 ${
                            entry.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}>
                            {entry.timestamp}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex space-x-2">
                <div className="flex-1 flex space-x-2">
                  <Input
                    placeholder="Type your message or ask a question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleVoiceToggle}
                    className={isListening ? "bg-red-50 border-red-200" : ""}
                  >
                    {isListening ? (
                      <MicOff className="h-4 w-4 text-red-500" />
                    ) : (
                      <Mic className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <Button onClick={handleSendMessage} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Info */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks you can ask the AI to help with</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleQuickAction(action.action)}
                  >
                    <action.icon className="mr-2 h-4 w-4" />
                    {action.text}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card>
            <CardHeader>
              <CardTitle>AI Capabilities</CardTitle>
              <CardDescription>What the assistant can help you with</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Appointment Management</p>
                    <p className="text-sm text-muted-foreground">Book, reschedule, and manage appointments</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Patient Lookup</p>
                    <p className="text-sm text-muted-foreground">Find patient records and medical history</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Information Retrieval</p>
                    <p className="text-sm text-muted-foreground">Access hospital data and generate reports</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Natural Conversation</p>
                    <p className="text-sm text-muted-foreground">Understand context and follow-up questions</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Usage Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Usage Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Queries processed</span>
                  <span className="font-medium">47</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Appointments booked</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Patient lookups</span>
                  <span className="font-medium">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Response time</span>
                  <span className="font-medium">0.8s</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}