# DashCTRL: my first home servers, written as files

> Three public repositories from 2023 that turn a computer at home into virtual machines: Proxmox, XCP-ng and a Caddy plugin, with what I would fix today.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/dashctrl/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/dashctrl/index.md
- Published: 2026-12-29
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



## Why it exists

In 2023 I had a computer at home that ran several others inside it. I created each one by clicking through a web page, and I could never make the same one twice.

DashCTRL is the GitHub organization where I learned to write those machines down instead. This page covers its three public infrastructure repositories. The rest of the organization is private, and stays out of this page.

| Repository | What it holds | When |
| --- | --- | --- |
| [proxmox-infra](https://github.com/DashCTRL/proxmox-infra) | Terraform files that create virtual machines on Proxmox, and domain names | April 2023 |
| [xcp-ng-infra](https://github.com/DashCTRL/xcp-ng-infra) | A guide, a script and two Terraform files for XCP-ng | July 2023 |
| [caddy-tracker](https://github.com/DashCTRL/caddy-tracker) | A plugin for the Caddy web server, to know where visitors come from | September 2023 |

Think of it as a workbook rather than a product. Some of it never worked, and those parts teach the most. What I built afterwards is on the [website infrastructure](https://antoineboucher.info/CV/blog/projects/notes/infrastructure/) page.

## How the pieces fit {#map}

*Diagram: One real computer, several virtual ones, and one door for visitors.*

Four words are enough to follow:

| Word | What it means |
| --- | --- |
| Hypervisor | The program that lets one computer run several others inside it. Proxmox and XCP-ng are two of them |
| Virtual machine | One of those computers. It has its own system, and believes it is alone |
| Template | A machine prepared once and kept as a model, ready to be copied |
| Terraform | A tool that reads a description of what should exist, compares it with what does, and makes the difference |

You use one hypervisor or the other. I tried Proxmox first, then XCP-ng three months later.

## Three ways to get a machine {#ways}

The Proxmox repository tries the same job in different ways, one folder each. They show the real choice behind any virtual machine: when do you do the work?

*Diagram: The same result, with the work done at three different moments.*

- `createclone` builds the model. It repacks the Ubuntu installer so it can answer its own questions, then installs Docker. The last step, keeping the result as a model, is still done by hand.
- `clone` copies that kind of model. The work was done once, so a copy starts ready.
- `cloud-init` starts from a generic Ubuntu image and hands it a list of instructions, read at the first start.

A fourth folder, `no-cloud-init`, does without that list.

Copying is the quickest to use, but a model grows old: it keeps the versions of the day it was made. Instructions at first start take longer each time, and always fetch what is current.

Here is the machine that `clone` describes:

[terraform/proxmox/clone/clone.tf](https://github.com/DashCTRL/proxmox-infra/blob/e2bcf6d81e7f2e7d43e0e586518537deec43b1c7/terraform/proxmox/clone/clone.tf#L34-L49)

```hcl
resource "proxmox_vm_qemu" "vm" {
    name        = local.vm_name
    target_node = local.node_name
    count = 1

    clone            = "ubuntu-cloud"
    full_clone       = true
    onboot           = true
    agent            = 1
    scsihw           = "virtio-scsi-pci"
    memory           = 2048
    cores            = 2
    sockets          = 1
    cpu              = "host"
    ipconfig0        = "ip=dhcp"
    sshkeys          = local.ssh_pub_key
```

- Lines 1: "There must be a machine", not "create a machine". Run it twice and you still have one.
- Lines 4: Change 1 to 3 to get three machines.
- Lines 6-7: The model to copy. A full copy keeps working if the model is deleted.
- Lines 8: Starts again by itself after a power cut.
- Lines 11-13: 2 GB of memory and two cores.
- Lines 15: The network chooses the address. This line comes back in the next section.
- Lines 16: The public half of a key, so I can sign in without a password.

## A green tick that proved nothing {#deploy}

The goal was to change a file on GitHub and see the server follow. A workflow does this: a list of steps that GitHub runs on a computer it lends you for a few minutes.

This one looks right. It goes to the folder, checks the files, plans, then applies. As I read it today, five things stand in its way, and each one hides the next. Tick them one by one:

The first is the one to remember. Each step opens a new window, so a `cd` in one step is forgotten by the next:

```yaml
# What the repository has: init runs at the top of the repository
- name: Go to the Terraform directory
  run: cd terraform/proxmox/clone
- name: Terraform Init
  run: terraform init

# What it needs: every step starts in the folder
defaults:
  run:
    working-directory: terraform/proxmox/clone
```

`terraform init` and `terraform validate` succeed in an empty folder. You get two green ticks for work that looked at nothing.

The workflow also applies every change without waiting for a person. For a machine you care about, I would keep the plan automatic and ask for a click before the last step.

## The same idea on XCP-ng {#xcp}

XCP-ng comes with a command called `xe`. The [script](https://github.com/DashCTRL/xcp-ng-infra/blob/75735004eadbd24d321c1da6b6cadd3be945363f/create_vm.sh) uses it to do everything in one go:

**What create_vm.sh asks for**

```text
actors: Script | Internet | XCP-ng
Script -> Internet: Downloads three Ubuntu installers
Script -> XCP-ng: Registers their folder as a disc library
Script -> XCP-ng: Copies a template into a new machine
Script -> XCP-ng: Puts an installer in its drive
Script -> XCP-ng: Adds a network card, memory and a 15 GB disk
Script -> XCP-ng: Starts it
XCP-ng --> Script: The installer waits for you
```

A script says what to do, and Terraform says what should exist. The difference shows on the second run: Terraform finds the machine and does nothing, while this script makes another one with the same name and the same network card number. Two machines with the same number on one network cannot both work properly.

It has a quieter surprise. The script puts "the last installer of the list" in the drive, but Bash keeps this kind of list in no particular order. You may get Ubuntu 16.04, 18.04 or 20.04.

## Knowing where visitors come from {#tracker}

`caddy-tracker` was meant to sit inside the web server. For each visit, it would look up the country of the address in a file on the server, time the answer, and write one line in the log. No outside service would see the visitors.

It stayed a draft: the path of the country file is a placeholder, and some of its parts are missing, so it cannot be built as it is. Its main function still has a good lesson in it:

[pkg/tracker.go](https://github.com/DashCTRL/caddy-tracker/blob/5546d1334d6f69f3749a89aa080e92852b9eea86/pkg/tracker.go#L56-L67)

```go
	startTime := time.Now()
	rec := httptest.NewRecorder()
	err = next.ServeHTTP(rec, r)
	if err != nil {
		return err
	}
	duration := time.Since(startTime)
	remoteIp, _, _ := net.SplitHostPort(r.RemoteAddr)
	addr := net.ParseIP(remoteIp)
	if addr == nil {
		return next.ServeHTTP(w, r)
	}
```

- Lines 2-3: The site answers into a recorder, a pretend visitor that keeps the whole reply in memory.
- Lines 7: That gives the time it took.
- Lines 9-11: If the address cannot be read, the code asks the site again, for the real visitor this time. The page has now been produced twice.

For a page you only read, twice is a small waste. For a form that sends an order, it is two orders. The recorded reply was already there, and sending it would have been enough.

The draft also writes the sign-in header and the full address of each page to the log. I would leave both out, since they can contain passwords and private links.

## If you want to try the Proxmox part {#run}

You need a Proxmox server, a template called `ubuntu-cloud`, and Terraform on your computer. The values go in variables whose names start with `TF_VAR_`:

```bash
git clone https://github.com/DashCTRL/proxmox-infra.git
cd proxmox-infra/terraform/proxmox/clone
export TF_VAR_pm_api_url="https://your-server:8006/api2/json"
export TF_VAR_pm_user="terraform@pam"
export TF_VAR_pm_tls_insecure=true
export TF_VAR_domain="example.home"
read -rs TF_VAR_pm_password && export TF_VAR_pm_password
terraform init
terraform plan
```

`plan` changes nothing. It shows what would be created. I wrote these commands from the files and did not run them again for this page. Before `apply`, remove the `provisioner` block at the end of `clone.tf`, which tries to connect to an address that is not one.

## What it can touch {#access}

| Access | For | What to know |
| --- | --- | --- |
| A Proxmox account | Create and delete machines | Use an account made for this, never the main one |
| An SSH key | Sign in to the new machines | Only the public half is copied to them |
| GitHub secrets | The workflow | GitHub hides them in its logs. The Terraform files also write a detailed log of their own, so I would turn that off |
| Port 8006 | Proxmox's control page | Keep it inside the house |

## What came after

Two ideas survived: describe the machine rather than the clicks, and test on something you can lose. The [infrastructure of this site](https://antoineboucher.info/CV/blog/projects/notes/infrastructure/) uses both, and the article [How my website's infrastructure works](https://antoineboucher.info/CV/blog/posts/infrastructure-as-code-guide/) has a version that runs on your computer in a few minutes. The [map of my home network](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/#map) shows where such machines live.

