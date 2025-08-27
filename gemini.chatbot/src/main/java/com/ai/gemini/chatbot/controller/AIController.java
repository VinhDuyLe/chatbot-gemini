package com.ai.gemini.chatbot.controller;

import com.ai.gemini.chatbot.service.QuestionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final QuestionService questionService;

    public AIController(QuestionService questionService) {
        this.questionService = questionService;
    }
    @PostMapping("/ask")
    public ResponseEntity<String> askQuestion(@RequestBody Map<String, String> payload) {
        String question = payload.get("question");
        // Here you would integrate with your AI model to get the answer
        String answer = questionService.getAnswer(question);
        return ResponseEntity.ok(answer);
    }
}
