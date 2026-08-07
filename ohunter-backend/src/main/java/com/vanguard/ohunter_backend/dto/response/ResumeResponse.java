package com.vanguard.ohunter_backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResumeResponse {

    private Long userId;

    private String resumeUrl;

    private String fileName;

    private Long fileSize;

}