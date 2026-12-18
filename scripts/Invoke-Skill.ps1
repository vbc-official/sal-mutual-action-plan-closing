<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-mutual-action-plan-closing.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-mutual-action-plan-closing'
)

$ErrorActionPreference = 'Stop'
$SkillId = '356'
$SkillSlug = 'sal-mutual-action-plan-closing'
$RepoUrl = 'https://github.com/vbc-official/sal-mutual-action-plan-closing.git'

$RequiredInputs = @(
    @{ Field = 'Target Go-Live Date & Driver'; Detail = 'The buyer''s business event or deadline requiring the solution to be live.' },
    @{ Field = 'Stakeholder & Approver Map'; Detail = 'Names and roles across Business, IT/Security, Legal, and Procurement.' },
    @{ Field = 'Standard Evaluation Steps'; Detail = 'Required milestones (pilot, infosec review, redlines, PO issuance).' },
    @{ Field = 'Historical Cycle Benchmarks'; Detail = 'Typical duration for security questionnaires, MSA redlines, and onboarding.' }
)
$Checklist = @(
    'Shared, reverse-engineered Mutual Action Plan document with named owners and dates.',
    'Confirmed Target Go-Live date and derived Required Signature Date.',
    'Parallelized Security, Legal, and Procurement track milestones.',
    'Weekly MAP status update cadence logged in CRM.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Using Mutual Action Plans (MAPs) to Keep Complex Deals on Track'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
