import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class CopilotService {
  private prisma = new PrismaClient();

  // -------------------------
  // RAG KNOWLEDGE BASE
  // -------------------------
  async ingestKnowledge(data: any) {
    // In production, this would chunk the text and send to a vector DB (Pinecone)
    // For v2.0 prototype, we store in Postgres for simulated keyword search
    return this.prisma.knowledgeDocument.create({
      data: {
        institutionId: data.institutionId || 'inst-123',
        title: data.title,
        category: data.category || 'POLICY',
        content: data.content,
        uploadedBy: data.uploadedBy || 'admin'
      }
    });
  }

  async getKnowledgeBase(institutionId: string) {
    return this.prisma.knowledgeDocument.findMany({
      where: { institutionId }
    });
  }

  // -------------------------
  // ENTERPRISE AI CHATBOT
  // -------------------------
  async chat(conversationId: string | null, message: string, userId: string) {
    let convId = conversationId;
    if (!convId) {
      const conv = await this.prisma.aiConversation.create({
        data: { userId, title: 'New Conversation' }
      });
      convId = conv.id;
    }

    // Save user message
    await this.prisma.aiMessage.create({
      data: { conversationId: convId, role: 'USER', content: message }
    });

    // SIMULATED RAG ENGINE RESPONSE
    let aiResponse = "I am the CampusOS AI Copilot. I can assist with academic planning and retrieving institutional policies.";
    if (message.toLowerCase().includes('policy')) {
      const docs = await this.prisma.knowledgeDocument.findMany({ take: 1 });
      if (docs.length > 0) {
        aiResponse = `Based on our internal knowledge base: "${docs[0]?.content ?? ''}"`;
      }
    }

    // Save AI response
    await this.prisma.aiMessage.create({
      data: { conversationId: convId, role: 'ASSISTANT', content: aiResponse }
    });

    return {
      conversationId: convId,
      reply: aiResponse
    };
  }

  // -------------------------
  // AI LESSON PLANNER
  // -------------------------
  async generateLessonPlan(subjectId: string, facultyId: string, topicName: string, bloomLevel: string) {
    const subject = await this.prisma.subject.findUnique({ where: { id: subjectId }});
    if(!subject) throw new NotFoundException('Subject not found');

    // Simulate AI Generation delay and JSON output
    const mockContent = {
      objective: `By the end of this lesson, students will be able to ${bloomLevel.toLowerCase()} the concepts of ${topicName}.`,
      activities: ['10 min intro', '20 min interactive lecture', '15 min group work'],
      assessment: '5 question MC quiz mapped to Bloom Level.'
    };

    return this.prisma.aiLessonPlan.create({
      data: {
        subjectId,
        facultyId,
        topicName,
        bloomLevel,
        contentJson: mockContent
      }
    });
  }
}
