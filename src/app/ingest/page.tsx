'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Upload, 
  FileText, 
  Image, 
  File, 
  X, 
  CheckCircle, 
  Clock,
  AlertCircle,
  Download
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  analysisResult?: {
    insights: string[];
    score: number;
    recommendations: string[];
  };
}

const mockAnalysis = {
  insights: [
    'Strong technical background in React and TypeScript',
    'Leadership experience with team management',
    'Excellent problem-solving and communication skills'
  ],
  score: 85,
  recommendations: [
    'Add more specific project metrics and outcomes',
    'Include relevant certifications or courses',
    'Highlight cross-functional collaboration experience'
  ]
};

export default function IngestPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileUpload = useCallback((files: FileList) => {
    Array.from(files).forEach((file) => {
      const uploadedFile: UploadedFile = {
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'uploading',
        progress: 0
      };

      setUploadedFiles(prev => [...prev, uploadedFile]);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadedFiles(prev => prev.map(f => {
          if (f.id === uploadedFile.id) {
            const newProgress = Math.min(f.progress + Math.random() * 30, 100);
            if (newProgress >= 100) {
              clearInterval(progressInterval);
              // Start processing
              setTimeout(() => {
                setUploadedFiles(prev => prev.map(f => 
                  f.id === uploadedFile.id 
                    ? { ...f, status: 'processing', progress: 0 }
                    : f
                ));
                
                // Simulate processing
                const processingInterval = setInterval(() => {
                  setUploadedFiles(prev => prev.map(f => {
                    if (f.id === uploadedFile.id) {
                      const newProgress = Math.min(f.progress + Math.random() * 25, 100);
                      if (newProgress >= 100) {
                        clearInterval(processingInterval);
                        return {
                          ...f,
                          status: 'completed',
                          progress: 100,
                          analysisResult: mockAnalysis
                        };
                      }
                      return { ...f, progress: newProgress };
                    }
                    return f;
                  }));
                }, 300);
              }, 500);
              
              return { ...f, status: 'uploading', progress: 100 };
            }
            return { ...f, progress: newProgress };
          }
          return f;
        }));
      }, 200);
    });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return Image;
    if (type.includes('pdf') || type.includes('document')) return FileText;
    return File;
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'error': return AlertCircle;
      default: return Clock;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold">Data Ingest</h1>
            <p className="text-muted-foreground">
              Upload and analyze your resume, projects, and career documents to get AI-powered insights and recommendations.
            </p>
          </div>

          {/* Upload Area */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>
                Drag and drop your files here, or click to browse. Supported formats: PDF, DOC, DOCX, TXT
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  isDragOver 
                    ? 'border-primary bg-primary/5' 
                    : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Drop your files here</h3>
                <p className="text-muted-foreground mb-4">
                  or click to browse from your computer
                </p>
                <Button
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.multiple = true;
                    input.accept = '.pdf,.doc,.docx,.txt';
                    input.onchange = (e) => {
                      const target = e.target as HTMLInputElement;
                      if (target.files) {
                        handleFileUpload(target.files);
                      }
                    };
                    input.click();
                  }}
                >
                  Choose Files
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Uploaded Files */}
          {uploadedFiles.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Uploaded Files</CardTitle>
                <CardDescription>
                  Track the progress of your document analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {uploadedFiles.map((file) => {
                  const FileIcon = getFileIcon(file.type);
                  const StatusIcon = getStatusIcon(file.status);
                  
                  return (
                    <div key={file.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <FileIcon className="h-8 w-8 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{file.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {formatFileSize(file.size)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <StatusIcon 
                            className={`h-4 w-4 ${
                              file.status === 'completed' 
                                ? 'text-green-500' 
                                : file.status === 'error'
                                ? 'text-red-500'
                                : 'text-yellow-500'
                            }`} 
                          />
                          <Badge 
                            variant={file.status === 'completed' ? 'default' : 'secondary'}
                            className="capitalize"
                          >
                            {file.status}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(file.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {file.status !== 'completed' && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {file.status === 'uploading' ? 'Uploading...' : 'Processing...'}
                            </span>
                            <span>{Math.round(file.progress)}%</span>
                          </div>
                          <Progress value={file.progress} className="h-2" />
                        </div>
                      )}

                      {file.status === 'completed' && file.analysisResult && (
                        <div className="space-y-4 mt-4">
                          <Separator />
                          <div>
                            <h4 className="font-medium mb-2">Analysis Score</h4>
                            <div className="flex items-center gap-2">
                              <Progress value={file.analysisResult.score} className="flex-1 h-2" />
                              <Badge variant="outline">{file.analysisResult.score}/100</Badge>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-medium mb-2">Key Insights</h4>
                            <ul className="space-y-1">
                              {file.analysisResult.insights.map((insight, index) => (
                                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                  {insight}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-medium mb-2">Recommendations</h4>
                            <ul className="space-y-1">
                              {file.analysisResult.recommendations.map((rec, index) => (
                                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <AlertCircle className="h-3 w-3 text-amber-500 mt-0.5 flex-shrink-0" />
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Download className="mr-2 h-4 w-4" />
                              Export Report
                            </Button>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}

          {/* Help Section */}
          <Card>
            <CardHeader>
              <CardTitle>Tips for Better Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Resume Files</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Use the most recent version</li>
                    <li>• Include quantifiable achievements</li>
                    <li>• Keep formatting clean and consistent</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Project Documents</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Include project descriptions and outcomes</li>
                    <li>• Add technical specifications when relevant</li>
                    <li>• Document your role and contributions</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}